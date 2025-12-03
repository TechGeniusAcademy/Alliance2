import { Router } from 'express';
import { query } from '../database/connection';
import { authMiddleware, roleMiddleware, AuthRequest } from '../middleware/auth';

const router = Router();

// All master routes require authentication and master role
router.use(authMiddleware);
router.use(roleMiddleware('master'));

// Master Dashboard
router.get('/dashboard', async (req: AuthRequest, res) => {
  try {
    const userId = req.user!.id;

    // Get master profile
    const profileResult = await query(
      `SELECT mp.*, array_agg(ms.specialization) as specializations
       FROM master_profiles mp
       LEFT JOIN master_specializations ms ON mp.id = ms.master_id
       WHERE mp.user_id = $1
       GROUP BY mp.id`,
      [userId]
    );

    const profile = profileResult.rows[0] || null;

    // Get statistics
    const [
      myOrdersCount,
      activeOrders,
      completedOrders,
      totalEarned,
      pendingResponses,
      portfolioCount,
      reviewsCount,
      avgRating,
      recentOrders,
      recentReviews
    ] = await Promise.all([
      query('SELECT COUNT(*) as count FROM orders WHERE master_id = $1', [userId]),
      query("SELECT COUNT(*) as count FROM orders WHERE master_id = $1 AND status = 'in_progress'", [userId]),
      query("SELECT COUNT(*) as count FROM orders WHERE master_id = $1 AND status = 'completed'", [userId]),
      query(`SELECT COALESCE(SUM(amount), 0) as total FROM transactions 
             WHERE user_id = $1 AND type = 'payment' AND status = 'completed'`, [userId]),
      query("SELECT COUNT(*) as count FROM order_responses WHERE master_id = $1 AND status = 'pending'", [userId]),
      query('SELECT COUNT(*) as count FROM portfolio_projects WHERE master_id = $1', [userId]),
      query('SELECT COUNT(*) as count FROM reviews WHERE master_id = $1', [userId]),
      query('SELECT COALESCE(AVG(rating), 0) as avg FROM reviews WHERE master_id = $1', [userId]),
      query(`SELECT o.uuid, o.title, o.status, o.budget_min, o.budget_max, o.created_at,
                    c.name as category_name, u.first_name, u.last_name
             FROM orders o
             LEFT JOIN categories c ON o.category_id = c.id
             LEFT JOIN users u ON o.client_id = u.id
             WHERE o.master_id = $1
             ORDER BY o.created_at DESC LIMIT 5`, [userId]),
      query(`SELECT r.rating, r.comment, r.created_at,
                    u.first_name, u.last_name
             FROM reviews r
             LEFT JOIN users u ON r.client_id = u.id
             WHERE r.master_id = $1
             ORDER BY r.created_at DESC LIMIT 5`, [userId])
    ]);

    res.json({
      dashboard: {
        profile: profile ? {
          companyName: profile.company_name,
          city: profile.city,
          experience: profile.experience,
          rating: profile.rating,
          reviewsCount: profile.reviews_count,
          completedOrders: profile.completed_orders,
          isVerified: profile.is_verified,
          specializations: profile.specializations?.filter(Boolean) || []
        } : null,
        statistics: {
          totalOrders: parseInt(myOrdersCount.rows[0].count),
          activeOrders: parseInt(activeOrders.rows[0].count),
          completedOrders: parseInt(completedOrders.rows[0].count),
          totalEarned: parseFloat(totalEarned.rows[0].total) || 0,
          pendingResponses: parseInt(pendingResponses.rows[0].count),
          portfolioProjects: parseInt(portfolioCount.rows[0].count),
          totalReviews: parseInt(reviewsCount.rows[0].count),
          averageRating: parseFloat(avgRating.rows[0].avg).toFixed(1),
        },
        recentOrders: recentOrders.rows.map(o => ({
          id: o.uuid,
          title: o.title,
          status: o.status,
          budgetMin: o.budget_min,
          budgetMax: o.budget_max,
          category: o.category_name,
          clientName: o.first_name ? `${o.first_name} ${o.last_name}` : 'Неизвестно',
          createdAt: o.created_at
        })),
        recentReviews: recentReviews.rows.map(r => ({
          rating: r.rating,
          comment: r.comment,
          clientName: r.first_name ? `${r.first_name} ${r.last_name}` : 'Аноним',
          createdAt: r.created_at
        }))
      }
    });
  } catch (error) {
    console.error('Master dashboard error:', error);
    res.status(500).json({ error: 'Failed to load dashboard' });
  }
});

// Get available orders (for masters to respond)
router.get('/available-orders', async (req: AuthRequest, res) => {
  try {
    const userId = req.user!.id;
    const { page = 1, limit = 10, category, city } = req.query;
    const offset = (Number(page) - 1) * Number(limit);

    let whereClause = "WHERE o.status = 'new' AND o.master_id IS NULL";
    const params: any[] = [];
    let paramIndex = 1;

    if (category) {
      whereClause += ` AND c.slug = $${paramIndex}`;
      params.push(category);
      paramIndex++;
    }

    if (city) {
      whereClause += ` AND o.city = $${paramIndex}`;
      params.push(city);
      paramIndex++;
    }

    const countResult = await query(
      `SELECT COUNT(*) as total FROM orders o
       LEFT JOIN categories c ON o.category_id = c.id
       ${whereClause}`,
      params
    );

    const ordersResult = await query(
      `SELECT o.uuid, o.title, o.description, o.budget_min, o.budget_max,
              o.deadline, o.city, o.is_urgent, o.created_at,
              c.name as category_name,
              u.first_name, u.last_name,
              (SELECT COUNT(*) FROM order_responses WHERE order_id = o.id) as responses_count,
              EXISTS(SELECT 1 FROM order_responses WHERE order_id = o.id AND master_id = $${paramIndex}) as has_responded
       FROM orders o
       LEFT JOIN categories c ON o.category_id = c.id
       LEFT JOIN users u ON o.client_id = u.id
       ${whereClause}
       ORDER BY o.is_urgent DESC, o.created_at DESC
       LIMIT $${paramIndex + 1} OFFSET $${paramIndex + 2}`,
      [...params, userId, limit, offset]
    );

    res.json({
      orders: ordersResult.rows.map(o => ({
        id: o.uuid,
        title: o.title,
        description: o.description?.substring(0, 200) + (o.description?.length > 200 ? '...' : ''),
        budgetMin: o.budget_min,
        budgetMax: o.budget_max,
        deadline: o.deadline,
        city: o.city,
        isUrgent: o.is_urgent,
        category: o.category_name,
        clientName: o.first_name ? `${o.first_name} ${o.last_name}` : 'Аноним',
        responsesCount: parseInt(o.responses_count),
        hasResponded: o.has_responded,
        createdAt: o.created_at
      })),
      pagination: {
        total: parseInt(countResult.rows[0].total),
        page: Number(page),
        limit: Number(limit),
        totalPages: Math.ceil(parseInt(countResult.rows[0].total) / Number(limit))
      }
    });
  } catch (error) {
    console.error('Get available orders error:', error);
    res.status(500).json({ error: 'Failed to get orders' });
  }
});

// Get my responses
router.get('/responses', async (req: AuthRequest, res) => {
  try {
    const userId = req.user!.id;
    const { page = 1, limit = 10, status } = req.query;
    const offset = (Number(page) - 1) * Number(limit);

    let whereClause = 'WHERE r.master_id = $1';
    const params: any[] = [userId];
    let paramIndex = 2;

    if (status) {
      whereClause += ` AND r.status = $${paramIndex}`;
      params.push(status);
      paramIndex++;
    }

    const countResult = await query(
      `SELECT COUNT(*) as total FROM order_responses r ${whereClause}`,
      params
    );

    const responsesResult = await query(
      `SELECT r.id, r.price, r.message, r.estimated_days, r.status, r.created_at,
              o.uuid as order_uuid, o.title as order_title, o.budget_min, o.budget_max,
              u.first_name, u.last_name
       FROM order_responses r
       JOIN orders o ON r.order_id = o.id
       LEFT JOIN users u ON o.client_id = u.id
       ${whereClause}
       ORDER BY r.created_at DESC
       LIMIT $${paramIndex} OFFSET $${paramIndex + 1}`,
      [...params, limit, offset]
    );

    res.json({
      responses: responsesResult.rows.map(r => ({
        id: r.id,
        price: r.price,
        message: r.message,
        estimatedDays: r.estimated_days,
        status: r.status,
        order: {
          id: r.order_uuid,
          title: r.order_title,
          budgetMin: r.budget_min,
          budgetMax: r.budget_max
        },
        clientName: r.first_name ? `${r.first_name} ${r.last_name}` : 'Аноним',
        createdAt: r.created_at
      })),
      pagination: {
        total: parseInt(countResult.rows[0].total),
        page: Number(page),
        limit: Number(limit),
        totalPages: Math.ceil(parseInt(countResult.rows[0].total) / Number(limit))
      }
    });
  } catch (error) {
    console.error('Get responses error:', error);
    res.status(500).json({ error: 'Failed to get responses' });
  }
});

export default router;
