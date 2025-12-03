import { Router } from 'express';
import { query } from '../database/connection';
import { authMiddleware, roleMiddleware, AuthRequest } from '../middleware/auth';

const router = Router();

// All admin routes require authentication and admin role
router.use(authMiddleware);
router.use(roleMiddleware('admin'));

// Admin Dashboard
router.get('/dashboard', async (req: AuthRequest, res) => {
  try {
    // Get statistics
    const [
      usersCount,
      mastersCount,
      clientsCount,
      ordersCount,
      activeOrders,
      completedOrders,
      totalRevenue,
      recentUsers,
      recentOrders
    ] = await Promise.all([
      query('SELECT COUNT(*) as count FROM users'),
      query("SELECT COUNT(*) as count FROM users WHERE role = 'master'"),
      query("SELECT COUNT(*) as count FROM users WHERE role = 'client'"),
      query('SELECT COUNT(*) as count FROM orders'),
      query("SELECT COUNT(*) as count FROM orders WHERE status = 'in_progress'"),
      query("SELECT COUNT(*) as count FROM orders WHERE status = 'completed'"),
      query("SELECT COALESCE(SUM(amount), 0) as total FROM transactions WHERE type = 'commission' AND status = 'completed'"),
      query(`SELECT uuid, email, role, first_name, last_name, created_at 
             FROM users ORDER BY created_at DESC LIMIT 5`),
      query(`SELECT o.uuid, o.title, o.status, o.created_at, u.first_name, u.last_name
             FROM orders o
             LEFT JOIN users u ON o.client_id = u.id
             ORDER BY o.created_at DESC LIMIT 5`)
    ]);

    res.json({
      dashboard: {
        statistics: {
          totalUsers: parseInt(usersCount.rows[0].count),
          totalMasters: parseInt(mastersCount.rows[0].count),
          totalClients: parseInt(clientsCount.rows[0].count),
          totalOrders: parseInt(ordersCount.rows[0].count),
          activeOrders: parseInt(activeOrders.rows[0].count),
          completedOrders: parseInt(completedOrders.rows[0].count),
          totalRevenue: parseFloat(totalRevenue.rows[0].total) || 0,
        },
        recentUsers: recentUsers.rows.map(u => ({
          id: u.uuid,
          email: u.email,
          role: u.role,
          name: `${u.first_name} ${u.last_name}`,
          createdAt: u.created_at
        })),
        recentOrders: recentOrders.rows.map(o => ({
          id: o.uuid,
          title: o.title,
          status: o.status,
          clientName: o.first_name ? `${o.first_name} ${o.last_name}` : 'Неизвестно',
          createdAt: o.created_at
        }))
      }
    });
  } catch (error) {
    console.error('Admin dashboard error:', error);
    res.status(500).json({ error: 'Failed to load dashboard' });
  }
});

// Get all users
router.get('/users', async (req: AuthRequest, res) => {
  try {
    const { page = 1, limit = 20, role, search } = req.query;
    const offset = (Number(page) - 1) * Number(limit);

    let whereClause = 'WHERE 1=1';
    const params: any[] = [];
    let paramIndex = 1;

    if (role) {
      whereClause += ` AND role = $${paramIndex}`;
      params.push(role);
      paramIndex++;
    }

    if (search) {
      whereClause += ` AND (email ILIKE $${paramIndex} OR first_name ILIKE $${paramIndex} OR last_name ILIKE $${paramIndex})`;
      params.push(`%${search}%`);
      paramIndex++;
    }

    const countResult = await query(
      `SELECT COUNT(*) as total FROM users ${whereClause}`,
      params
    );

    const usersResult = await query(
      `SELECT uuid, email, role, first_name, last_name, phone, is_active, is_verified, created_at
       FROM users ${whereClause}
       ORDER BY created_at DESC
       LIMIT $${paramIndex} OFFSET $${paramIndex + 1}`,
      [...params, limit, offset]
    );

    res.json({
      users: usersResult.rows.map(u => ({
        id: u.uuid,
        email: u.email,
        role: u.role,
        firstName: u.first_name,
        lastName: u.last_name,
        phone: u.phone,
        isActive: u.is_active,
        isVerified: u.is_verified,
        createdAt: u.created_at
      })),
      pagination: {
        total: parseInt(countResult.rows[0].total),
        page: Number(page),
        limit: Number(limit),
        totalPages: Math.ceil(parseInt(countResult.rows[0].total) / Number(limit))
      }
    });
  } catch (error) {
    console.error('Get users error:', error);
    res.status(500).json({ error: 'Failed to get users' });
  }
});

export default router;
