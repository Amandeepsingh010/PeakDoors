import express from 'express';
import {
  getAllReviewsAdmin,
  deleteReviewAdmin,
  getAdminStats,
} from '../controllers/adminController.js';
import { protect, isAdmin } from '../middleware/authMiddleware.js';

const router = express.Router();

// All admin routes strictly require authentication AND admin role
router.use(protect, isAdmin);

router.get('/reviews', getAllReviewsAdmin);
router.delete('/reviews/:id', deleteReviewAdmin);
router.get('/stats', getAdminStats);

export default router;
