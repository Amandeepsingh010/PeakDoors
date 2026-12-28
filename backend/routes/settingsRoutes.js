import express from 'express';
import { getSiteSettings } from '../controllers/settingsController.js';

const router = express.Router();

// Public read endpoint for live website info & counters
router.get('/', getSiteSettings);

export default router;
