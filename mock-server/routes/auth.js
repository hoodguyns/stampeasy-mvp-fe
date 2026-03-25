/**
 * Authentication Routes (Mock)
 * 
 * PRODUCTION NOTES:
 * - Replace with Auth0, Clerk, or Firebase Authentication
 * - Use bcrypt for password hashing
 * - Implement proper JWT with refresh tokens
 * - Store tokens in HttpOnly cookies, NOT localStorage
 * - Add rate limiting on login/signup endpoints
 * - Implement email verification
 * - Add 2FA support for sensitive operations
 */

import express from 'express';
import jwt from 'jsonwebtoken';
import { readData, writeData } from '../utils/dataStore.js';

const router = express.Router();
const JWT_SECRET = process.env.JWT_SECRET || 'mock_secret_key';

// POST /api/auth/signup
router.post('/signup', async (req, res) => {
  try {
    const { name, email, phone, password, role } = req.body;

    // Validation
    if (!name || !email || !password || !role) {
      return res.status(400).json({ error: 'Missing required fields' });
    }

    if (!['customer', 'vendor'].includes(role)) {
      return res.status(400).json({ error: 'Invalid role. Must be customer or vendor' });
    }

    // Load existing users
    const users = await readData('users');

    // Check if user exists
    if (users.find(u => u.email === email)) {
      return res.status(409).json({ error: 'User already exists' });
    }

    // Create new user
    const newUser = {
      id: `user_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`,
      name,
      email,
      phone,
      password, // PRODUCTION: Hash with bcrypt
      role,
      createdAt: new Date().toISOString(),
      status: role === 'vendor' ? 'pending_onboarding' : 'active'
    };

    users.push(newUser);
    await writeData('users', users);

    // Generate token
    const token = jwt.sign(
      { userId: newUser.id, email: newUser.email, role: newUser.role },
      JWT_SECRET,
      { expiresIn: '7d' }
    );

    // Store session
    const sessions = await readData('sessions');
    sessions.push({
      token,
      userId: newUser.id,
      createdAt: new Date().toISOString(),
      expiresAt: new Date(Date.now() + 7 * 24 * 60 * 60 * 1000).toISOString()
    });
    await writeData('sessions', sessions);

    // Return user without password
    const { password: _, ...userWithoutPassword } = newUser;

    res.status(201).json({
      token,
      user: userWithoutPassword
    });

  } catch (error) {
    console.error('Signup error:', error);
    res.status(500).json({ error: 'Signup failed' });
  }
});

// POST /api/auth/login
router.post('/login', async (req, res) => {
  try {
    const { email, password } = req.body;

    if (!email || !password) {
      return res.status(400).json({ error: 'Email and password required' });
    }

    const users = await readData('users');
    const user = users.find(u => u.email === email);

    if (!user) {
      return res.status(401).json({ error: 'Invalid credentials' });
    }

    // PRODUCTION: Use bcrypt.compare(password, user.password)
    if (user.password !== password) {
      return res.status(401).json({ error: 'Invalid credentials' });
    }

    // Generate token
    const token = jwt.sign(
      { userId: user.id, email: user.email, role: user.role },
      JWT_SECRET,
      { expiresIn: '7d' }
    );

    // Store session
    const sessions = await readData('sessions');
    sessions.push({
      token,
      userId: user.id,
      createdAt: new Date().toISOString(),
      expiresAt: new Date(Date.now() + 7 * 24 * 60 * 60 * 1000).toISOString()
    });
    await writeData('sessions', sessions);

    const { password: _, ...userWithoutPassword } = user;

    res.json({
      token,
      user: userWithoutPassword
    });

  } catch (error) {
    console.error('Login error:', error);
    res.status(500).json({ error: 'Login failed' });
  }
});

// GET /api/auth/me
router.get('/me', async (req, res) => {
  try {
    const authHeader = req.headers.authorization;

    if (!authHeader || !authHeader.startsWith('Bearer ')) {
      return res.status(401).json({ error: 'No token provided' });
    }

    const token = authHeader.substring(7);

    // Verify token
    const decoded = jwt.verify(token, JWT_SECRET);

    // Check session exists
    const sessions = await readData('sessions');
    const session = sessions.find(s => s.token === token);

    if (!session) {
      return res.status(401).json({ error: 'Invalid session' });
    }

    // Check session expiry
    if (new Date(session.expiresAt) < new Date()) {
      return res.status(401).json({ error: 'Session expired' });
    }

    // Get user
    const users = await readData('users');
    const user = users.find(u => u.id === decoded.userId);

    if (!user) {
      return res.status(404).json({ error: 'User not found' });
    }

    const { password: _, ...userWithoutPassword } = user;
    res.json({ user: userWithoutPassword });

  } catch (error) {
    if (error.name === 'JsonWebTokenError') {
      return res.status(401).json({ error: 'Invalid token' });
    }
    console.error('Auth me error:', error);
    res.status(500).json({ error: 'Authentication failed' });
  }
});

// POST /api/auth/logout
router.post('/logout', async (req, res) => {
  try {
    const authHeader = req.headers.authorization;
    
    if (authHeader && authHeader.startsWith('Bearer ')) {
      const token = authHeader.substring(7);
      
      // Remove session
      let sessions = await readData('sessions');
      sessions = sessions.filter(s => s.token !== token);
      await writeData('sessions', sessions);
    }

    res.json({ message: 'Logged out successfully' });
  } catch (error) {
    console.error('Logout error:', error);
    res.status(500).json({ error: 'Logout failed' });
  }
});

export default router;