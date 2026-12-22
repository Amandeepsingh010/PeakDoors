import express from 'express';
import {
  getReviews,
  createReview,
  deleteReview,
  getMyReviews,
  getReviewStats,
} from '../controllers/reviewController.js';
import { protect } from '../middleware/authMiddleware.js';
import { reviewLimiter } from '../middleware/rateLimiter.js';

const router = express.Router();

// Public routes
router.get('/', getReviews);
router.get('/stats', getReviewStats);

// Protected routes (Require logged in account)
router.get('/my-reviews', protect, getMyReviews);
router.post('/', protect, reviewLimiter, createReview);
router.delete('/:id', protect, deleteReview);

export default router;

