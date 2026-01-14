// Authentication controller: login and user creation.
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const { pool } = require('../config/db');

// Build a signed JWT for the client.
const signToken = (user) =>
  jwt.sign(
    { id: user.id, username: user.username, role: user.role },
    process.env.JWT_SECRET || 'supersecretjwtkey',
    { expiresIn: '1d' }
  );

// Login with username and password.
const login = async (req, res) => {
  const { username, password } = req.body;
  if (!username || !password) {
    return res.status(400).json({ message: 'Username and password are required' });
  }
  const result = await pool.query('SELECT * FROM users WHERE username=$1 AND is_active=TRUE', [
    username,
  ]);
  const user = result.rows[0];
  if (!user) {
    return res.status(401).json({ message: 'Invalid credentials' });
  }
  const valid = await bcrypt.compare(password, user.password_hash);
  if (!valid) {
    return res.status(401).json({ message: 'Invalid credentials' });
  }
  const token = signToken(user);
  const assetsRes = await pool.query(
    'SELECT inr_balance, usdt_balance FROM user_assets WHERE user_id=$1',
    [user.id]
  );
  return res.json({
    token,
    role: user.role,
    username: user.username,
    assets: assetsRes.rows[0] || { inr_balance: 0, usdt_balance: 0 },
  });
};

// Admin-only: register new users while respecting role limits.
const register = async (req, res) => {
  const { username, password, role } = req.body;
  if (!username || !password || !role) {
    return res.status(400).json({ message: 'Username, password, and role are required' });
  }
  if (!['ADMIN', 'EMPLOYEE'].includes(role)) {
    return res.status(400).json({ message: 'Role must be ADMIN or EMPLOYEE' });
  }

  // Enforce maximum account counts.
  const adminCount = await pool.query("SELECT COUNT(*) FROM users WHERE role='ADMIN'");
  const employeeCount = await pool.query("SELECT COUNT(*) FROM users WHERE role='EMPLOYEE'");
  if (role === 'ADMIN' && parseInt(adminCount.rows[0].count, 10) >= 5) {
    return res.status(400).json({ message: 'Admin account limit reached (max 5)' });
  }
  if (role === 'EMPLOYEE' && parseInt(employeeCount.rows[0].count, 10) >= 20) {
    return res.status(400).json({ message: 'Employee account limit reached (max 20)' });
  }

  const existing = await pool.query('SELECT id FROM users WHERE username=$1', [username]);
  if (existing.rows[0]) {
    return res.status(400).json({ message: 'Username already exists' });
  }

  const hash = await bcrypt.hash(password, 10);
  const userResult = await pool.query(
    'INSERT INTO users (username, password_hash, role, is_active) VALUES ($1,$2,$3,$4) RETURNING id, username, role',
    [username, hash, role, true]
  );
  const newUser = userResult.rows[0];
  await pool.query(
    'INSERT INTO user_assets (user_id, inr_balance, usdt_balance) VALUES ($1,$2,$3) ON CONFLICT (user_id) DO NOTHING',
    [newUser.id, 0, 0]
  );
  return res.status(201).json({ message: 'User created', user: newUser });
};

// Return current user profile and balances.
const me = async (req, res) => {
  const userId = req.user.id;
  const profileRes = await pool.query(
    'SELECT id, username, role, is_active FROM users WHERE id=$1 AND is_active=TRUE',
    [userId]
  );
  const profile = profileRes.rows[0];
  if (!profile) {
    return res.status(404).json({ message: 'User not found or inactive' });
  }
  const assetsRes = await pool.query(
    'SELECT inr_balance, usdt_balance FROM user_assets WHERE user_id=$1',
    [userId]
  );
  return res.json({ ...profile, assets: assetsRes.rows[0] || { inr_balance: 0, usdt_balance: 0 } });
};

module.exports = { login, register, me };
