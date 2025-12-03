import { Router } from 'express';
import { query } from '../database/connection';
import { authMiddleware, roleMiddleware, AuthRequest } from '../middleware/auth';

const router = Router();

// All secret shopper routes require authentication and secret_shopper role
router.use(authMiddleware);
router.use(roleMiddleware('secret_shopper'));

// Secret Shopper Dashboard
router.get('/dashboard', async (req: AuthRequest, res) => {
  try {
    const userId = req.user!.id;

    // Get secret shopper profile
    const profileResult = await query(
      `SELECT * FROM secret_shopper_profiles WHERE user_id = $1`,
      [userId]
    );

    const profile = profileResult.rows[0] || null;

    // Get statistics
    const [
      totalChecks,
      completedChecks,
      pendingChecks,
      inProgressChecks,
      totalEarned,
      avgRating,
      recentChecks,
      assignedMasters
    ] = await Promise.all([
      query('SELECT COUNT(*) as count FROM secret_checks WHERE shopper_id = $1', [userId]),
      query("SELECT COUNT(*) as count FROM secret_checks WHERE shopper_id = $1 AND status = 'completed'", [userId]),
      query("SELECT COUNT(*) as count FROM secret_checks WHERE shopper_id = $1 AND status = 'pending'", [userId]),
      query("SELECT COUNT(*) as count FROM secret_checks WHERE shopper_id = $1 AND status = 'in_progress'", [userId]),
      query(`SELECT COALESCE(SUM(reward), 0) as total FROM secret_checks 
             WHERE shopper_id = $1 AND status = 'completed'`, [userId]),
      query(`SELECT COALESCE(AVG(quality_score), 0) as avg FROM secret_checks 
             WHERE shopper_id = $1 AND status = 'completed'`, [userId]),
      query(`SELECT sc.id, sc.task_description, sc.status, sc.reward,
                    sc.deadline, sc.created_at, sc.completed_at,
                    mp.company_name as master_company,
                    u.first_name, u.last_name
             FROM secret_checks sc
             LEFT JOIN master_profiles mp ON sc.master_id = mp.user_id
             LEFT JOIN users u ON sc.master_id = u.id
             WHERE sc.shopper_id = $1
             ORDER BY sc.created_at DESC LIMIT 5`, [userId]),
      query(`SELECT DISTINCT mp.company_name, u.first_name, u.last_name,
                    (SELECT COUNT(*) FROM secret_checks WHERE master_id = mp.user_id AND shopper_id = $1) as checks_count
             FROM secret_checks sc
             JOIN master_profiles mp ON sc.master_id = mp.user_id
             JOIN users u ON mp.user_id = u.id
             WHERE sc.shopper_id = $1
             ORDER BY checks_count DESC LIMIT 5`, [userId])
    ]);

    res.json({
      dashboard: {
        profile: profile ? {
          assignedRegions: profile.assigned_regions,
          specialization: profile.specialization,
          isActive: profile.is_active,
          rating: profile.rating,
          completedChecks: profile.completed_checks
        } : null,
        statistics: {
          totalChecks: parseInt(totalChecks.rows[0].count),
          completedChecks: parseInt(completedChecks.rows[0].count),
          pendingChecks: parseInt(pendingChecks.rows[0].count),
          inProgressChecks: parseInt(inProgressChecks.rows[0].count),
          totalEarned: parseFloat(totalEarned.rows[0].total) || 0,
          averageRating: parseFloat(avgRating.rows[0].avg).toFixed(1)
        },
        recentChecks: recentChecks.rows.map(c => ({
          id: c.id,
          description: c.task_description,
          status: c.status,
          reward: c.reward,
          deadline: c.deadline,
          masterCompany: c.master_company,
          masterName: c.first_name ? `${c.first_name} ${c.last_name}` : 'Неизвестно',
          createdAt: c.created_at,
          completedAt: c.completed_at
        })),
        assignedMasters: assignedMasters.rows.map(m => ({
          company: m.company_name,
          name: m.first_name ? `${m.first_name} ${m.last_name}` : 'Неизвестно',
          checksCount: parseInt(m.checks_count)
        }))
      }
    });
  } catch (error) {
    console.error('Secret shopper dashboard error:', error);
    res.status(500).json({ error: 'Failed to load dashboard' });
  }
});

// Get my checks
router.get('/checks', async (req: AuthRequest, res) => {
  try {
    const userId = req.user!.id;
    const { page = 1, limit = 10, status } = req.query;
    const offset = (Number(page) - 1) * Number(limit);

    let whereClause = 'WHERE sc.shopper_id = $1';
    const params: any[] = [userId];
    let paramIndex = 2;

    if (status) {
      whereClause += ` AND sc.status = $${paramIndex}`;
      params.push(status);
      paramIndex++;
    }

    const countResult = await query(
      `SELECT COUNT(*) as total FROM secret_checks sc ${whereClause}`,
      params
    );

    const checksResult = await query(
      `SELECT sc.*, 
              mp.company_name as master_company, mp.city as master_city,
              u.first_name, u.last_name, u.phone, u.email
       FROM secret_checks sc
       LEFT JOIN master_profiles mp ON sc.master_id = mp.user_id
       LEFT JOIN users u ON sc.master_id = u.id
       ${whereClause}
       ORDER BY 
         CASE WHEN sc.status = 'pending' THEN 1
              WHEN sc.status = 'in_progress' THEN 2
              ELSE 3 END,
         sc.deadline ASC
       LIMIT $${paramIndex} OFFSET $${paramIndex + 1}`,
      [...params, limit, offset]
    );

    res.json({
      checks: checksResult.rows.map(c => ({
        id: c.id,
        taskDescription: c.task_description,
        checkCriteria: c.check_criteria,
        status: c.status,
        reward: c.reward,
        deadline: c.deadline,
        master: {
          company: c.master_company,
          city: c.master_city,
          name: c.first_name ? `${c.first_name} ${c.last_name}` : 'Неизвестно',
          phone: c.status !== 'pending' ? c.phone : null,
          email: c.status !== 'pending' ? c.email : null
        },
        report: c.report,
        qualityScore: c.quality_score,
        createdAt: c.created_at,
        completedAt: c.completed_at
      })),
      pagination: {
        total: parseInt(countResult.rows[0].total),
        page: Number(page),
        limit: Number(limit),
        totalPages: Math.ceil(parseInt(countResult.rows[0].total) / Number(limit))
      }
    });
  } catch (error) {
    console.error('Get checks error:', error);
    res.status(500).json({ error: 'Failed to get checks' });
  }
});

// Start a check (change status from pending to in_progress)
router.post('/checks/:id/start', async (req: AuthRequest, res) => {
  try {
    const userId = req.user!.id;
    const { id } = req.params;

    const checkResult = await query(
      `UPDATE secret_checks 
       SET status = 'in_progress', started_at = NOW()
       WHERE id = $1 AND shopper_id = $2 AND status = 'pending'
       RETURNING *`,
      [id, userId]
    );

    if (checkResult.rows.length === 0) {
      return res.status(404).json({ error: 'Check not found or already started' });
    }

    res.json({
      message: 'Check started successfully',
      check: checkResult.rows[0]
    });
  } catch (error) {
    console.error('Start check error:', error);
    res.status(500).json({ error: 'Failed to start check' });
  }
});

// Submit check report
router.post('/checks/:id/submit', async (req: AuthRequest, res) => {
  try {
    const userId = req.user!.id;
    const { id } = req.params;
    const { report, rating, communicationScore, qualityScore, timelinessScore, photos } = req.body;

    if (!report) {
      return res.status(400).json({ error: 'Report is required' });
    }

    const checkResult = await query(
      `UPDATE secret_checks 
       SET status = 'completed', 
           report = $1,
           rating = $2,
           communication_score = $3,
           quality_score = $4,
           timeliness_score = $5,
           photos = $6,
           completed_at = NOW()
       WHERE id = $7 AND shopper_id = $8 AND status = 'in_progress'
       RETURNING *`,
      [report, rating, communicationScore, qualityScore, timelinessScore, 
       photos ? JSON.stringify(photos) : null, id, userId]
    );

    if (checkResult.rows.length === 0) {
      return res.status(404).json({ error: 'Check not found or not in progress' });
    }

    // Update secret shopper profile stats
    await query(
      `UPDATE secret_shopper_profiles 
       SET completed_checks = completed_checks + 1,
           rating = (
             SELECT COALESCE(AVG(quality_score), 0) 
             FROM secret_checks 
             WHERE shopper_id = $1 AND status = 'completed'
           )
       WHERE user_id = $1`,
      [userId]
    );

    res.json({
      message: 'Report submitted successfully',
      check: checkResult.rows[0]
    });
  } catch (error) {
    console.error('Submit check error:', error);
    res.status(500).json({ error: 'Failed to submit report' });
  }
});

export default router;
