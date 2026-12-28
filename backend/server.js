import http from 'http';
import express from 'express';
import { Server } from 'socket.io';
import cors from 'cors';
import morgan from 'morgan';
import dotenv from 'dotenv';
import path from 'path';
import { fileURLToPath } from 'url';
import { connectDB } from './config/db.js';

// Route imports
import authRoutes from './routes/authRoutes.js';
import quoteRoutes from './routes/quoteRoutes.js';
import reviewRoutes from './routes/reviewRoutes.js';
import adminRoutes from './routes/adminRoutes.js';
import settingsRoutes from './routes/settingsRoutes.js';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// Explicitly load .env from the backend directory regardless of where process was launched
dotenv.config({ path: path.resolve(__dirname, '.env') });

const app = express();
const server = http.createServer(app);
const PORT = process.env.PORT || 5000;

// Connect to MongoDB
connectDB();

// Setup Socket.IO for bidirectional real-time review updates
const io = new Server(server, {
  cors: {
    origin: '*', // Allow frontend development requests
    methods: ['GET', 'POST', 'PUT', 'DELETE', 'OPTIONS'],
    credentials: true,
  },
});

// Attach io to Express application so controllers can emit events via req.app.get('io')
app.set('io', io);

io.on('connection', (socket) => {
  console.log(`⚡ [Socket.IO] Real-time client connected: ${socket.id}`);

  socket.on('disconnect', () => {
    console.log(`🔌 [Socket.IO] Client disconnected: ${socket.id}`);
  });
});

// Middleware
app.use(
  cors({
    origin: '*',
    methods: ['GET', 'POST', 'PUT', 'DELETE', 'OPTIONS'],
    allowedHeaders: ['Content-Type', 'Authorization'],
  })
);
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(morgan('dev'));

// API Routes
app.use('/api/auth', authRoutes);
app.use('/api/quotes', quoteRoutes);
app.use('/api/reviews', reviewRoutes);
app.use('/api/admin', adminRoutes);
app.use('/api/settings', settingsRoutes);

// Health check endpoint
app.get('/api/health', (req, res) => {
  res.status(200).json({
    status: 'ok',
    service: 'Peakdoors Garage Doors API',
    timestamp: new Date().toISOString(),
    telegram: {
      configured: Boolean(process.env.TELEGRAM_BOT_TOKEN && process.env.TELEGRAM_CHAT_ID),
      hasToken: Boolean(process.env.TELEGRAM_BOT_TOKEN),
      chatId: process.env.TELEGRAM_CHAT_ID || null,
    },
    ownerSignup: {
      configured: Boolean(process.env.OWNER_SECRET_CODE?.trim()),
    },
    socketio: {
      activeConnections: io.engine.clientsCount,
    },
    envLoadedFrom: path.resolve(__dirname, '.env'),
  });
});

// Root friendly welcome
app.get('/', (req, res) => {
  res.send('Peakdoors Garage Doors API is running with real-time Socket.IO and Authentication.');
});

// Global Error Handler
app.use((err, req, res, next) => {
  console.error('Unhandled Server Error:', err);
  res.status(500).json({
    success: false,
    message: 'An unexpected server error occurred.',
    error: process.env.NODE_ENV === 'production' ? null : err.message,
  });
});

server.listen(PORT, () => {
  console.log(`=========================================`);
  console.log(`  🚀 Peakdoors Server listening on port ${PORT}`);
  console.log(`  🌐 Healthcheck: http://localhost:${PORT}/api/health`);
  console.log(`  🔐 Auth Endpoint: http://localhost:${PORT}/api/auth`);
  console.log(`  📩 Quotes Endpoint: http://localhost:${PORT}/api/quotes`);
  console.log(`  ⭐ Reviews Endpoint: http://localhost:${PORT}/api/reviews`);
  console.log(`  🛡️  Admin Endpoint: http://localhost:${PORT}/api/admin`);
  console.log(`  ⚡ Socket.IO Real-time: Active`);
  console.log(`=========================================`);
});
