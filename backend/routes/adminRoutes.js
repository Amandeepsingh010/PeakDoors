import express from 'express';
import {
  getAllReviewsAdmin,
  updateReviewAdmin,
  deleteReviewAdmin,
  getAllQuotesAdmin,
  updateQuoteAdmin,
  deleteQuoteAdmin,
  getAllUsersAdmin,
  updateUserAdmin,
  deleteUserAdmin,
  getOwnerAccount,
  updateOwnerAccount,
  deleteOwnerAccount,
  getAdminStats,
} from '../controllers/adminController.js';
import { getSiteSettings, updateSiteSettings } from '../controllers/settingsController.js';
import { protect, isOwner } from '../middleware/authMiddleware.js';

const router = express.Router();

// Strictly allow ONLY the single owner document from the `owner` collection
router.use(protect, isOwner);

// Dashboard stats
router.get('/stats', getAdminStats);

// Reviews CRUD
router.get('/reviews', getAllReviewsAdmin);
router.put('/reviews/:id', updateReviewAdmin);
router.delete('/reviews/:id', deleteReviewAdmin);

// Quotes CRUD
router.get('/quotes', getAllQuotesAdmin);
router.put('/quotes/:id', updateQuoteAdmin);
router.delete('/quotes/:id', deleteQuoteAdmin);

// Users CRUD
router.get('/users', getAllUsersAdmin);
router.put('/users/:id', updateUserAdmin);
router.delete('/users/:id', deleteUserAdmin);

// Owner own account CRUD (including self-deletion)
router.get('/owner/me', getOwnerAccount);
router.put('/owner/me', updateOwnerAccount);
router.delete('/owner/me', deleteOwnerAccount);

// Live site settings (phones, location, email, hours, holidays, counters)
router.get('/settings', getSiteSettings);
router.put('/settings', updateSiteSettings);

export default router;
