import { Router } from 'express';
import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';
import { query } from '../database/connection';
import { config } from '../config';
import { authMiddleware, AuthRequest } from '../middleware/auth';

const router = Router();

// Register
router.post('/register', async (req, res) => {
  try {
    const { email, password, firstName, lastName, phone, role } = req.body;

    // Validate required fields
    if (!email || !password || !firstName || !lastName || !role) {
      return res.status(400).json({ error: 'All fields are required' });
    }

    // Validate role
    const validRoles = ['client', 'master'];
    if (!validRoles.includes(role)) {
      return res.status(400).json({ error: 'Invalid role' });
    }

    // Check if user exists
    const existingUser = await query('SELECT id FROM users WHERE email = $1', [email]);
    if (existingUser.rows.length > 0) {
      return res.status(400).json({ error: 'User with this email already exists' });
    }

    // Hash password
    const passwordHash = await bcrypt.hash(password, 12);

    // Create user
    const result = await query(
      `INSERT INTO users (email, password_hash, first_name, last_name, phone, role)
       VALUES ($1, $2, $3, $4, $5, $6)
       RETURNING id, uuid, email, role, first_name, last_name`,
      [email, passwordHash, firstName, lastName, phone || null, role]
    );

    const user = result.rows[0];

    // If master, create master profile
    if (role === 'master') {
      const { city, experience, companyName, about, specializations } = req.body;
      
      const profileResult = await query(
        `INSERT INTO master_profiles (user_id, city, experience, company_name, about)
         VALUES ($1, $2, $3, $4, $5)
         RETURNING id`,
        [user.id, city || null, experience || null, companyName || null, about || null]
      );

      // Add specializations
      if (specializations && Array.isArray(specializations)) {
        for (const spec of specializations) {
          await query(
            `INSERT INTO master_specializations (master_id, specialization) VALUES ($1, $2)`,
            [profileResult.rows[0].id, spec]
          );
        }
      }
    }

    // Generate token
    const token = jwt.sign(
      { userId: user.id }, 
      config.jwt.secret as string, 
      { expiresIn: config.jwt.expiresIn as string }
    );

    res.status(201).json({
      message: 'Registration successful',
      user: {
        id: user.uuid,
        email: user.email,
        role: user.role,
        firstName: user.first_name,
        lastName: user.last_name,
      },
      token,
    });
  } catch (error) {
    console.error('Registration error:', error);
    res.status(500).json({ error: 'Registration failed' });
  }
});

// Login
router.post('/login', async (req, res) => {
  try {
    const { email, password } = req.body;

    if (!email || !password) {
      return res.status(400).json({ error: 'Email and password are required' });
    }

    // Find user
    const result = await query(
      `SELECT id, uuid, email, password_hash, role, first_name, last_name, is_active
       FROM users WHERE email = $1`,
      [email]
    );

    if (result.rows.length === 0) {
      return res.status(401).json({ error: 'Invalid email or password' });
    }

    const user = result.rows[0];

    if (!user.is_active) {
      return res.status(401).json({ error: 'Account is deactivated' });
    }

    // Verify password
    const isValidPassword = await bcrypt.compare(password, user.password_hash);
    if (!isValidPassword) {
      return res.status(401).json({ error: 'Invalid email or password' });
    }

    // Generate token
    const token = jwt.sign(
      { userId: user.id }, 
      config.jwt.secret as string, 
      { expiresIn: config.jwt.expiresIn as string }
    );

    res.json({
      message: 'Login successful',
      user: {
        id: user.uuid,
        email: user.email,
        role: user.role,
        firstName: user.first_name,
        lastName: user.last_name,
      },
      token,
    });
  } catch (error) {
    console.error('Login error:', error);
    res.status(500).json({ error: 'Login failed' });
  }
});

// Get current user
router.get('/me', authMiddleware, async (req: AuthRequest, res) => {
  try {
    const result = await query(
      `SELECT uuid, email, role, first_name, last_name, phone, avatar_url, is_verified, created_at
       FROM users WHERE id = $1`,
      [req.user!.id]
    );

    if (result.rows.length === 0) {
      return res.status(404).json({ error: 'User not found' });
    }

    const user = result.rows[0];

    // If master, get profile info
    let masterProfile = null;
    if (user.role === 'master') {
      const profileResult = await query(
        `SELECT mp.*, array_agg(ms.specialization) as specializations
         FROM master_profiles mp
         LEFT JOIN master_specializations ms ON mp.id = ms.master_id
         WHERE mp.user_id = $1
         GROUP BY mp.id`,
        [req.user!.id]
      );
      if (profileResult.rows.length > 0) {
        masterProfile = profileResult.rows[0];
      }
    }

    res.json({
      user: {
        id: user.uuid,
        email: user.email,
        role: user.role,
        firstName: user.first_name,
        lastName: user.last_name,
        phone: user.phone,
        avatarUrl: user.avatar_url,
        isVerified: user.is_verified,
        createdAt: user.created_at,
        ...(masterProfile && { masterProfile }),
      },
    });
  } catch (error) {
    console.error('Get user error:', error);
    res.status(500).json({ error: 'Failed to get user info' });
  }
});

export default router;
