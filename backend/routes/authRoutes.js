import express from 'express';
import {
  register,
  registerOwner,
  getOwnerStatus,
  login,
  getMe,
  updateProfile,
  forgotPassword,
  resetPassword,
} from '../controllers/authController.js';
import { protect } from '../middleware/authMiddleware.js';
import { authLimiter } from '../middleware/rateLimiter.js';

const router = express.Router();

// Public Authentication endpoints with rate limiting
router.get('/owner-status', getOwnerStatus);
router.post('/register', authLimiter, register);
router.post('/register-owner', authLimiter, registerOwner);
router.post('/login', authLimiter, login);
router.post('/forgot-password', authLimiter, forgotPassword);
router.post('/reset-password', authLimiter, resetPassword);

// Protected endpoints
router.get('/me', protect, getMe);
router.put('/profile', protect, updateProfile);

export default router;
