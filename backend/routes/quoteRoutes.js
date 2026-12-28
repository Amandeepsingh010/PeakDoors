import express from 'express';
import {
  createQuote,
  getQuotes,
  getQuoteById,
  deleteQuote,
} from '../controllers/quoteController.js';
import { protect, isAdmin } from '../middleware/authMiddleware.js';

const router = express.Router();

// @route   POST /api/quotes
// @desc    Submit a new quote request from the Peakdoors website form
router.post('/', createQuote);

// @route   GET /api/quotes
// @desc    Retrieve all submitted quotes (Owner only)
router.get('/', protect, isAdmin, getQuotes);

// @route   GET /api/quotes/:id
// @desc    Get a single quote by ID (Owner only)
router.get('/:id', protect, isAdmin, getQuoteById);

// @route   DELETE /api/quotes/:id
// @desc    Delete a quote permanently from the database (Owner only)
router.delete('/:id', protect, isAdmin, deleteQuote);

export default router;
