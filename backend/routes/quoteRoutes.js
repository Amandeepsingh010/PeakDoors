import express from 'express';
import { createQuote, getQuotes, getQuoteById } from '../controllers/quoteController.js';

const router = express.Router();

// @route   POST /api/quotes
// @desc    Submit a new quote request from the Peakdoors website form
router.post('/', createQuote);

// @route   GET /api/quotes
// @desc    Retrieve all submitted quotes
router.get('/', getQuotes);

// @route   GET /api/quotes/:id
// @desc    Get a single quote by ID
router.get('/:id', getQuoteById);

export default router;
