import express from 'express';
import cors from 'cors';
import morgan from 'morgan';
import dotenv from 'dotenv';
import path from 'path';
import { fileURLToPath } from 'url';
import { connectDB } from './config/db.js';
import quoteRoutes from './routes/quoteRoutes.js';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// Explicitly load .env from the backend directory regardless of where process was launched
dotenv.config({ path: path.resolve(__dirname, '.env') });

const app = express();
const PORT = process.env.PORT || 5000;

// Connect to MongoDB
connectDB();

// Middleware
app.use(
  cors({
    origin: '*', // Allow development frontend requests
    methods: ['GET', 'POST', 'PUT', 'DELETE', 'OPTIONS'],
    allowedHeaders: ['Content-Type', 'Authorization'],
  })
);
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(morgan('dev'));

// API Routes
app.use('/api/quotes', quoteRoutes);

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
    envLoadedFrom: path.resolve(__dirname, '.env'),
  });
});

// Root friendly welcome
app.get('/', (req, res) => {
  res.send('Peakdoors Garage Doors API is running. Submit quotes to POST /api/quotes');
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

app.listen(PORT, () => {
  console.log(`=========================================`);
  console.log(`  🚀 Peakdoors Server listening on port ${PORT}`);
  console.log(`  🌐 Healthcheck: http://localhost:${PORT}/api/health`);
  console.log(`  📩 Quotes Endpoint: http://localhost:${PORT}/api/quotes`);
  console.log(`=========================================`);
});
