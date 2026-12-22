import mongoose from 'mongoose';
import Review from '../models/Review.js';
import User from '../models/User.js';
import Quote from '../models/Quote.js';

/**
 * @desc Admin: Get all reviews with full user metadata
 * @route GET /api/admin/reviews
 * @access Private (Admin only)
 */
export const getAllReviewsAdmin = async (req, res) => {
  try {
    const reviews = await Review.find()
      .populate('userId', 'name email role createdAt')
      .sort({ createdAt: -1 })
      .lean();

    return res.status(200).json({
      success: true,
      count: reviews.length,
      reviews,
    });
  } catch (error) {
    console.error('Admin get reviews error:', error);
    return res.status(500).json({
      success: false,
      message: 'Failed to retrieve administrative reviews.',
    });
  }
};

/**
 * @desc Admin: Delete any review permanently
 * @route DELETE /api/admin/reviews/:id
 * @access Private (Admin only)
 */
export const deleteReviewAdmin = async (req, res) => {
  try {
    const { id } = req.params;

    if (!mongoose.Types.ObjectId.isValid(id)) {
      return res.status(400).json({
        success: false,
        message: 'Invalid review ID.',
      });
    }

    const review = await Review.findById(id);
    if (!review) {
      return res.status(404).json({
        success: false,
        message: 'Review not found.',
      });
    }

    await Review.findByIdAndDelete(id);

    // Broadcast deletion in real time to all connected clients
    const io = req.app.get('io');
    if (io) {
      io.emit('reviewDeleted', { reviewId: id, adminAction: true });
      console.log(`[Admin Action] Deleted review ${id} and broadcasted to clients.`);
    }

    return res.status(200).json({
      success: true,
      message: 'Review has been removed by administrator.',
      reviewId: id,
    });
  } catch (error) {
    console.error('Admin delete review error:', error);
    return res.status(500).json({
      success: false,
      message: 'Failed to delete review.',
    });
  }
};

/**
 * @desc Admin: Get dashboard overview statistics
 * @route GET /api/admin/stats
 * @access Private (Admin only)
 */
export const getAdminStats = async (req, res) => {
  try {
    const [userCount, reviewCount, quoteCount, reviews] = await Promise.all([
      User.countDocuments(),
      Review.countDocuments(),
      Quote.countDocuments(),
      Review.find().select('rating'),
    ]);

    let sum = 0;
    reviews.forEach((r) => {
      sum += Number(r.rating) || 5;
    });
    const avgRating = reviews.length > 0 ? Number((sum / reviews.length).toFixed(1)) : 5.0;

    return res.status(200).json({
      success: true,
      stats: {
        totalUsers: userCount,
        totalReviews: reviewCount,
        totalQuotes: quoteCount,
        averageRating: avgRating,
      },
    });
  } catch (error) {
    console.error('Admin stats error:', error);
    return res.status(500).json({
      success: false,
      message: 'Failed to retrieve administrative statistics.',
    });
  }
};
