// Entry point for the TECHswap backend server.
// This server handles authentication, role enforcement, price updates, and reporting.
const express = require('express');
const http = require('http');
const cors = require('cors');
const dotenv = require('dotenv');
const socketio = require('socket.io');
const jwt = require('jsonwebtoken');
const { initDb, pool } = require('./config/db');

dotenv.config();

const app = express();
const server = http.createServer(app);
const io = new socketio.Server(server, {
  cors: {
    origin: '*',
    methods: ['GET', 'POST'],
  },
});

// Store io instance so controllers can emit live updates.
app.set('io', io);

// Basic middleware.
app.use(cors());
app.use(express.json());

// Routes.
app.use('/api/auth', require('./routes/authRoutes'));
app.use('/api/prices', require('./routes/priceRoutes'));
app.use('/api/reports', require('./routes/reportRoutes'));

// Socket events for pushing live price changes.
io.on('connection', async (socket) => {
  // Basic token validation for socket connections.
  const authHeader = socket.handshake.headers.authorization || '';
  const token = authHeader.startsWith('Bearer ') ? authHeader.slice(7) : null;
  if (!token) {
    socket.disconnect();
    return;
  }
  try {
    jwt.verify(token, process.env.JWT_SECRET || 'supersecretjwtkey');
  } catch (err) {
    socket.disconnect();
    return;
  }

  // Send current price immediately on connect.
  const current = await pool.query(
    'SELECT id, buy_price, sell_price, valid_from, valid_until, is_active, created_at FROM price_settings WHERE is_active=TRUE ORDER BY created_at DESC LIMIT 1'
  );
  socket.emit('price:update', current.rows[0] || null);
});

// Start server after DB init to avoid runtime errors.
const start = async () => {
  try {
    await initDb();
    const port = process.env.PORT || 4000;
    server.listen(port, () => console.log(`TECHswap API running on port ${port}`));
  } catch (err) {
    console.error('Failed to start server', err);
    process.exit(1);
  }
};

start();
