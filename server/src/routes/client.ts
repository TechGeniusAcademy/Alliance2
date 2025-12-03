import { Router } from 'express';
import { query } from '../database/connection';
import { authMiddleware, roleMiddleware, AuthRequest } from '../middleware/auth';

const router = Router();

// All client routes require authentication and client role
router.use(authMiddleware);
router.use(roleMiddleware('client'));

// Client Dashboard
router.get('/dashboard', async (req: AuthRequest, res) => {
  try {
    const userId = req.user!.id;

    // Get statistics
    const [
      myOrdersCount,
      activeOrders,
      completedOrders,
      totalSpent,
      recentOrders,
      recentMessages
    ] = await Promise.all([
      query('SELECT COUNT(*) as count FROM orders WHERE client_id = $1', [userId]),
      query("SELECT COUNT(*) as count FROM orders WHERE client_id = $1 AND status IN ('new', 'in_progress')", [userId]),
      query("SELECT COUNT(*) as count FROM orders WHERE client_id = $1 AND status = 'completed'", [userId]),
      query(`SELECT COALESCE(SUM(amount), 0) as total FROM transactions 
             WHERE user_id = $1 AND type = 'payment' AND status = 'completed'`, [userId]),
      query(`SELECT o.uuid, o.title, o.status, o.budget_min, o.budget_max, o.created_at,
                    c.name as category_name
             FROM orders o
             LEFT JOIN categories c ON o.category_id = c.id
             WHERE o.client_id = $1
             ORDER BY o.created_at DESC LIMIT 5`, [userId]),
      query(`SELECT m.id, m.message, m.created_at, m.is_read,
                    u.first_name, u.last_name
             FROM messages m
             JOIN orders o ON m.order_id = o.id
             JOIN users u ON m.sender_id = u.id
             WHERE o.client_id = $1 AND m.receiver_id = $1
             ORDER BY m.created_at DESC LIMIT 5`, [userId])
    ]);

    res.json({
      dashboard: {
        statistics: {
          totalOrders: parseInt(myOrdersCount.rows[0].count),
          activeOrders: parseInt(activeOrders.rows[0].count),
          completedOrders: parseInt(completedOrders.rows[0].count),
          totalSpent: parseFloat(totalSpent.rows[0].total) || 0,
        },
        recentOrders: recentOrders.rows.map(o => ({
          id: o.uuid,
          title: o.title,
          status: o.status,
          budgetMin: o.budget_min,
          budgetMax: o.budget_max,
          category: o.category_name,
          createdAt: o.created_at
        })),
        recentMessages: recentMessages.rows.map(m => ({
          id: m.id,
          message: m.message.substring(0, 100) + (m.message.length > 100 ? '...' : ''),
          senderName: `${m.first_name} ${m.last_name}`,
          isRead: m.is_read,
          createdAt: m.created_at
        }))
      }
    });
  } catch (error) {
    console.error('Client dashboard error:', error);
    res.status(500).json({ error: 'Failed to load dashboard' });
  }
});

// Get my orders
router.get('/orders', async (req: AuthRequest, res) => {
  try {
    const userId = req.user!.id;
    const { page = 1, limit = 10, status } = req.query;
    const offset = (Number(page) - 1) * Number(limit);

    let whereClause = 'WHERE o.client_id = $1';
    const params: any[] = [userId];
    let paramIndex = 2;

    if (status) {
      whereClause += ` AND o.status = $${paramIndex}`;
      params.push(status);
      paramIndex++;
    }

    const countResult = await query(
      `SELECT COUNT(*) as total FROM orders o ${whereClause}`,
      params
    );

    const ordersResult = await query(
      `SELECT o.uuid, o.title, o.description, o.status, o.budget_min, o.budget_max,
              o.deadline, o.city, o.is_urgent, o.created_at,
              c.name as category_name,
              (SELECT COUNT(*) FROM order_responses WHERE order_id = o.id) as responses_count
       FROM orders o
       LEFT JOIN categories c ON o.category_id = c.id
       ${whereClause}
       ORDER BY o.created_at DESC
       LIMIT $${paramIndex} OFFSET $${paramIndex + 1}`,
      [...params, limit, offset]
    );

    res.json({
      orders: ordersResult.rows.map(o => ({
        id: o.uuid,
        title: o.title,
        description: o.description,
        status: o.status,
        budgetMin: o.budget_min,
        budgetMax: o.budget_max,
        deadline: o.deadline,
        city: o.city,
        isUrgent: o.is_urgent,
        category: o.category_name,
        responsesCount: parseInt(o.responses_count),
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
    console.error('Get client orders error:', error);
    res.status(500).json({ error: 'Failed to get orders' });
  }
});

export default router;
