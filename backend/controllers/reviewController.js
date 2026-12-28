import mongoose from 'mongoose';
import Review from '../models/Review.js';
import User from '../models/User.js';
import { sendReviewTelegramNotification } from '../services/telegramService.js';

// Seed demo reviews with permanent demonstration profiles if database is completely empty
const initialSeedUser = {
  name: 'David MacLeod',
  email: 'david.macleod@example.com',
  role: 'customer',
};

const seedReviewsData = [
  {
    rating: 5,
    title: 'Snapped Spring Fixed In Under 2 Hours!',
    comment:
      'Woke up on a snowy Monday morning and couldn’t get the car out due to a snapped torsion spring. Peakdoors responded immediately, arrived with the exact commercial-grade replacement springs, and had us running smoothly before noon. Flawless service and upfront pricing!',
    serviceType: 'Broken Spring Replacement',
    location: 'Vernon, BC',
    createdAt: new Date('2026-02-14T09:30:00Z'),
  },
  {
    rating: 5,
    title: 'Stunning Modern Glass Door Installation',
    comment:
      'We wanted a full-view black anodized aluminum garage door to complement our mountain modern home. The Peakdoors team provided expert guidance on thermal insulation and wind rating. The fit and finish are exceptional. Worth every penny!',
    serviceType: 'Full View Glass Door Installation',
    location: 'Kelowna, BC',
    createdAt: new Date('2026-01-22T14:15:00Z'),
  },
  {
    rating: 5,
    title: 'Dependable Rolling Steel Commercial Repair',
    comment:
      'Our warehouse rolling steel door came off track during deliveries. Peakdoors arrived with heavy rigging, safely secured the bay, and replaced the worn cables with zero downtime for our distribution trucks. They are our go-to overhead door team.',
    serviceType: 'Rolling Steel Door Repair',
    location: 'Salmon Arm, BC',
    createdAt: new Date('2026-03-05T11:45:00Z'),
  },
  {
    rating: 5,
    title: 'Quick response on frayed cables',
    comment:
      'Noticed our lifting cables fraying and called Peakdoors after reading reviews. Technician arrived on time, was super polite, explained everything clearly, and balanced our door perfectly.',
    serviceType: 'Cable Replacement',
    location: 'Armstrong, BC',
    createdAt: new Date('2026-03-12T16:20:00Z'),
  },
];

/**
 * Seed initial reviews if collection is completely fresh
 */
const ensureSeedReviews = async () => {
  try {
    const count = await Review.countDocuments();
    if (count === 0) {
      let seedUser = await User.findOne({ email: initialSeedUser.email });
      if (!seedUser) {
        seedUser = await User.create({
          name: initialSeedUser.name,
          email: initialSeedUser.email,
          password: 'Password123!',
          role: 'customer',
        });
      }

      await Review.insertMany(
        seedReviewsData.map((s) => ({
          ...s,
          userId: seedUser._id,
        }))
      );
      console.log('✅ [Review Seeder] Seeded initial verified reviews into MongoDB.');
    }
  } catch (err) {
    console.warn('Seed reviews check note:', err.message);
  }
};

/**
 * Calculate statistical distribution for reviews
 */
const calculateReviewStats = (reviews) => {
  if (!reviews || reviews.length === 0) {
    return {
      averageRating: 0,
      totalReviews: 0,
      breakdown: { 5: 0, 4: 0, 3: 0, 2: 0, 1: 0 },
    };
  }

  const breakdown = { 5: 0, 4: 0, 3: 0, 2: 0, 1: 0 };
  let sum = 0;

  for (const r of reviews) {
    const star = Math.min(5, Math.max(1, Math.round(Number(r.rating) || 5)));
    breakdown[star] = (breakdown[star] || 0) + 1;
    sum += Number(r.rating) || 5;
  }

  const averageRating = Number((sum / reviews.length).toFixed(1));

  return {
    averageRating,
    totalReviews: reviews.length,
    breakdown,
  };
};

/**
 * @desc Get all customer reviews populated with user details & aggregated stats
 * @route GET /api/reviews
 * @access Public
 */
export const getReviews = async (req, res) => {
  try {
    const reviews = await Review.find()
      .populate('userId', 'name email role')
      .sort({ createdAt: -1 })
      .lean();

    const stats = calculateReviewStats(reviews);

    return res.status(200).json({
      success: true,
      count: reviews.length,
      stats,
      reviews,
    });
  } catch (error) {
    console.error('Error fetching reviews:', error);
    return res.status(500).json({
      success: false,
      message: 'Failed to retrieve reviews from database.',
      error: error.message,
    });
  }
};

/**
 * @desc Submit a new review (Authenticated customers only)
 * @route POST /api/reviews
 * @access Private
 */
export const createReview = async (req, res) => {
  try {
    if (req.isOwnerAccount) {
      return res.status(403).json({
        success: false,
        message: 'Owner accounts cannot submit customer reviews. Please use a customer account.',
      });
    }

    const { rating, comment, title, serviceType, location } = req.body;

    // Validate inputs
    if (!rating || !comment) {
      return res.status(400).json({
        success: false,
        message: 'Please provide both a star rating and a written review comment.',
      });
    }

    const numRating = Number(rating);
    if (isNaN(numRating) || numRating < 1 || numRating > 5) {
      return res.status(400).json({
        success: false,
        message: 'Star rating must be between 1 and 5.',
      });
    }

    if (comment.trim().length < 10) {
      return res.status(400).json({
        success: false,
        message: 'Review comment must be at least 10 characters long.',
      });
    }

    // 1. Save permanently to MongoDB using authenticated user ID (never frontend user ID)
    const review = await Review.create({
      userId: req.user._id,
      rating: Math.round(numRating),
      comment: comment.trim(),
      title: title ? title.trim() : '',
      serviceType: serviceType ? serviceType.trim() : 'Garage Door Service',
      location: location ? location.trim() : 'British Columbia',
    });

    // Populate user details for immediate display
    const populatedReview = await Review.findById(review._id)
      .populate('userId', 'name email role')
      .lean();

    // 2. Real-Time WebSocket Broadcast via Socket.IO
    const io = req.app.get('io');
    if (io) {
      io.emit('newReview', populatedReview);
      console.log(`[Socket.IO] Broadcasted newReview from ${req.user.name}`);
    }

    // 3. Telegram notification alert to owner's phone
    sendReviewTelegramNotification({
      name: req.user.name,
      rating: numRating,
      location: location || 'British Columbia',
      serviceType: serviceType || 'Garage Door Service',
      title: title || 'New Customer Review',
      comment: comment.trim(),
    }).catch((err) => console.warn('Telegram review notification skipped:', err.message));

    return res.status(201).json({
      success: true,
      message: 'Your review has been saved and published in real-time!',
      review: populatedReview,
    });
  } catch (error) {
    console.error('Error creating review:', error);
    return res.status(500).json({
      success: false,
      message: error.message || 'Failed to submit review.',
    });
  }
};

/**
 * @desc Delete a review (Owner ONLY)
 * @route DELETE /api/reviews/:id
 * @access Private (Owner only)
 */
export const deleteReview = async (req, res) => {
  try {
    const { id } = req.params;

    if (!mongoose.Types.ObjectId.isValid(id)) {
      return res.status(400).json({
        success: false,
        message: 'Invalid review ID format.',
      });
    }

    // Only the singleton owner account (`owner` collection) can delete reviews
    if (!req.isOwnerAccount) {
      return res.status(403).json({
        success: false,
        message: 'Access denied: Only the owner is authorized to delete reviews.',
      });
    }

    const review = await Review.findByIdAndDelete(id);

    if (!review) {
      return res.status(404).json({
        success: false,
        message: 'Review not found.',
      });
    }

    // Real-Time WebSocket Broadcast via Socket.IO to instantly remove from all screens
    const io = req.app.get('io');
    if (io) {
      io.emit('reviewDeleted', { reviewId: id, adminAction: true });
      console.log(`[Socket.IO] Owner permanently deleted review ID: ${id}`);
    }

    return res.status(200).json({
      success: true,
      message: 'Review has been permanently deleted from the database.',
      reviewId: id,
    });
  } catch (error) {
    console.error('Error deleting review:', error);
    return res.status(500).json({
      success: false,
      message: 'Failed to delete review.',
    });
  }
};

/**
 * @desc Get all reviews submitted by the currently logged-in customer
 * @route GET /api/reviews/my-reviews
 * @access Private
 */
export const getMyReviews = async (req, res) => {
  try {
    if (req.isOwnerAccount) {
      return res.status(200).json({
        success: true,
        count: 0,
        reviews: [],
      });
    }

    const myReviews = await Review.find({ userId: req.user._id })
      .populate('userId', 'name email role')
      .sort({ createdAt: -1 })
      .lean();

    return res.status(200).json({
      success: true,
      count: myReviews.length,
      reviews: myReviews,
    });
  } catch (error) {
    console.error('Error fetching user reviews:', error);
    return res.status(500).json({
      success: false,
      message: 'Failed to retrieve your reviews.',
    });
  }
};

/**
 * @desc Get overall review statistics
 * @route GET /api/reviews/stats
 * @access Public
 */
export const getReviewStats = async (req, res) => {
  try {
    const reviews = await Review.find().select('rating');
    const stats = calculateReviewStats(reviews);

    return res.status(200).json({
      success: true,
      stats,
    });
  } catch (error) {
    console.error('Error fetching review stats:', error);
    return res.status(500).json({
      success: false,
      message: 'Failed to calculate review statistics.',
    });
  }
};

