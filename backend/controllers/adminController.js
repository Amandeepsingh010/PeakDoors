import mongoose from 'mongoose';
import Review from '../models/Review.js';
import User from '../models/User.js';
import Quote from '../models/Quote.js';
import Owner from '../models/Owner.js';
import { getMemoryQuotes, removeMemoryQuote } from './quoteController.js';

const VALID_QUOTE_STATUSES = ['Pending', 'Contacted', 'Scheduled', 'Completed'];

// ==========================================
// REVIEWS (collection: reviews)
// ==========================================

/**
 * @desc Owner: Get all reviews with full user metadata
 * @route GET /api/admin/reviews
 * @access Private (Owner only)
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
    console.error('Owner get reviews error:', error);
    return res.status(500).json({
      success: false,
      message: 'Failed to retrieve reviews.',
    });
  }
};

/**
 * @desc Owner: Update any review in database and live website
 * @route PUT /api/admin/reviews/:id
 * @access Private (Owner only)
 */
export const updateReviewAdmin = async (req, res) => {
  try {
    const { id } = req.params;
    const { rating, title, comment, serviceType, location } = req.body;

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

    if (rating !== undefined) {
      const numRating = Number(rating);
      if (Number.isNaN(numRating) || numRating < 1 || numRating > 5) {
        return res.status(400).json({
          success: false,
          message: 'Rating must be between 1 and 5.',
        });
      }
      review.rating = Math.round(numRating);
    }

    if (comment !== undefined) {
      const trimmedComment = String(comment).trim();
      if (trimmedComment.length < 5) {
        return res.status(400).json({
          success: false,
          message: 'Review comment must be at least 5 characters long.',
        });
      }
      review.comment = trimmedComment;
    }

    if (title !== undefined) review.title = String(title).trim();
    if (serviceType !== undefined) review.serviceType = String(serviceType).trim() || 'Garage Door Service';
    if (location !== undefined) review.location = String(location).trim() || 'British Columbia';

    await review.save();

    const populated = await Review.findById(id)
      .populate('userId', 'name email role createdAt')
      .lean();

    const io = req.app.get('io');
    if (io) {
      io.emit('reviewUpdated', populated);
      console.log(`[Owner Action] Updated review ${id} and broadcasted to clients.`);
    }

    return res.status(200).json({
      success: true,
      message: 'Review updated in the database and live website.',
      review: populated,
    });
  } catch (error) {
    console.error('Owner update review error:', error);
    return res.status(500).json({
      success: false,
      message: error.message || 'Failed to update review.',
    });
  }
};

/**
 * @desc Owner: Delete any review permanently from database and live website
 * @route DELETE /api/admin/reviews/:id
 * @access Private (Owner only)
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

    const review = await Review.findByIdAndDelete(id);
    if (!review) {
      return res.status(404).json({
        success: false,
        message: 'Review not found.',
      });
    }

    const io = req.app.get('io');
    if (io) {
      io.emit('reviewDeleted', { reviewId: id, adminAction: true });
      console.log(`[Owner Action] Permanently deleted review ${id} and broadcasted to clients.`);
    }

    return res.status(200).json({
      success: true,
      message: 'Review has been permanently deleted from the database and live website.',
      reviewId: id,
    });
  } catch (error) {
    console.error('Owner delete review error:', error);
    return res.status(500).json({
      success: false,
      message: 'Failed to delete review.',
    });
  }
};

// ==========================================
// QUOTES (collection: quotes)
// ==========================================

/**
 * @desc Owner: Get all submitted quotes
 * @route GET /api/admin/quotes
 * @access Private (Owner only)
 */
export const getAllQuotesAdmin = async (req, res) => {
  try {
    const isDbConnected = mongoose.connection.readyState === 1;
    if (isDbConnected) {
      const quotes = await Quote.find().sort({ createdAt: -1 }).lean();
      return res.status(200).json({
        success: true,
        count: quotes.length,
        quotes,
        storage: 'mongodb',
      });
    }

    const memoryQuotes = getMemoryQuotes();
    return res.status(200).json({
      success: true,
      count: memoryQuotes.length,
      quotes: memoryQuotes,
      storage: 'in-memory-fallback',
    });
  } catch (error) {
    console.error('Owner get quotes error:', error);
    return res.status(500).json({
      success: false,
      message: 'Failed to retrieve quote requests.',
    });
  }
};

/**
 * @desc Owner: Update any quote in database
 * @route PUT /api/admin/quotes/:id
 * @access Private (Owner only)
 */
export const updateQuoteAdmin = async (req, res) => {
  try {
    const { id } = req.params;
    const { name, phone, city, message, status } = req.body;

    if (!mongoose.Types.ObjectId.isValid(id)) {
      return res.status(400).json({
        success: false,
        message: 'Invalid quote ID.',
      });
    }

    const quote = await Quote.findById(id);
    if (!quote) {
      return res.status(404).json({
        success: false,
        message: 'Quote not found.',
      });
    }

    if (name !== undefined) quote.name = String(name).trim();
    if (phone !== undefined) quote.phone = String(phone).trim();
    if (city !== undefined) quote.city = String(city).trim();
    if (message !== undefined) quote.message = String(message).trim();
    if (status !== undefined) {
      if (!VALID_QUOTE_STATUSES.includes(status)) {
        return res.status(400).json({
          success: false,
          message: `Invalid status. Allowed: ${VALID_QUOTE_STATUSES.join(', ')}`,
        });
      }
      quote.status = status;
    }

    await quote.save();

    return res.status(200).json({
      success: true,
      message: 'Quote updated in the database.',
      quote,
    });
  } catch (error) {
    console.error('Owner update quote error:', error);
    return res.status(500).json({
      success: false,
      message: error.message || 'Failed to update quote.',
    });
  }
};

/**
 * @desc Owner: Delete any quote permanently from database
 * @route DELETE /api/admin/quotes/:id
 * @access Private (Owner only)
 */
export const deleteQuoteAdmin = async (req, res) => {
  try {
    const { id } = req.params;
    const isDbConnected = mongoose.connection.readyState === 1;

    if (isDbConnected) {
      if (!mongoose.Types.ObjectId.isValid(id)) {
        return res.status(400).json({
          success: false,
          message: 'Invalid quote ID.',
        });
      }

      const deleted = await Quote.findByIdAndDelete(id);
      if (!deleted) {
        return res.status(404).json({
          success: false,
          message: 'Quote not found.',
        });
      }
    } else {
      const removed = removeMemoryQuote(id);
      if (!removed) {
        return res.status(404).json({
          success: false,
          message: 'Quote not found.',
        });
      }
    }

    const io = req.app.get('io');
    if (io) {
      io.emit('quoteDeleted', { quoteId: id, adminAction: true });
      console.log(`[Owner Action] Permanently deleted quote ${id}.`);
    }

    return res.status(200).json({
      success: true,
      message: 'Quote has been permanently deleted from the database.',
      quoteId: id,
    });
  } catch (error) {
    console.error('Owner delete quote error:', error);
    return res.status(500).json({
      success: false,
      message: 'Failed to delete quote.',
    });
  }
};

// ==========================================
// USERS (collection: users)
// ==========================================

/**
 * @desc Owner: Get all registered users with review counts
 * @route GET /api/admin/users
 * @access Private (Owner only)
 */
export const getAllUsersAdmin = async (req, res) => {
  try {
    const [users, reviewCounts] = await Promise.all([
      User.find().select('-password').sort({ createdAt: -1 }).lean(),
      Review.aggregate([{ $group: { _id: '$userId', count: { $sum: 1 } } }]),
    ]);

    const countMap = new Map(reviewCounts.map((r) => [String(r._id), r.count]));
    const usersWithCounts = users.map((u) => ({
      ...u,
      reviewCount: countMap.get(String(u._id)) || 0,
    }));

    return res.status(200).json({
      success: true,
      count: usersWithCounts.length,
      users: usersWithCounts,
    });
  } catch (error) {
    console.error('Owner get users error:', error);
    return res.status(500).json({
      success: false,
      message: 'Failed to retrieve users.',
    });
  }
};

/**
 * @desc Owner: Edit a user's details in database
 * @route PUT /api/admin/users/:id
 * @access Private (Owner only)
 */
export const updateUserAdmin = async (req, res) => {
  try {
    const { id } = req.params;
    const { name, email } = req.body;

    if (!mongoose.Types.ObjectId.isValid(id)) {
      return res.status(400).json({
        success: false,
        message: 'Invalid user ID.',
      });
    }

    const user = await User.findById(id).select('-password');
    if (!user) {
      return res.status(404).json({
        success: false,
        message: 'User not found.',
      });
    }

    if (name !== undefined) {
      const trimmedName = String(name).trim();
      if (!trimmedName) {
        return res.status(400).json({ success: false, message: 'Name cannot be empty.' });
      }
      user.name = trimmedName;
    }

    if (email !== undefined) {
      const normalizedEmail = String(email).toLowerCase().trim();
      const [existingUser, existingOwner] = await Promise.all([
        User.findOne({ email: normalizedEmail, _id: { $ne: id } }).lean(),
        Owner.findOne({ email: normalizedEmail }).lean(),
      ]);
      if (existingUser || existingOwner) {
        return res.status(400).json({
          success: false,
          message: 'Another account already uses this email address.',
        });
      }
      user.email = normalizedEmail;
    }

    await user.save();

    return res.status(200).json({
      success: true,
      message: 'User updated in the database.',
      user,
    });
  } catch (error) {
    console.error('Owner update user error:', error);
    return res.status(500).json({
      success: false,
      message: error.message || 'Failed to update user.',
    });
  }
};

/**
 * @desc Owner: Permanently delete a user AND their associated reviews from database
 * @route DELETE /api/admin/users/:id
 * @access Private (Owner only)
 */
export const deleteUserAdmin = async (req, res) => {
  try {
    const { id } = req.params;

    if (!mongoose.Types.ObjectId.isValid(id)) {
      return res.status(400).json({
        success: false,
        message: 'Invalid user ID.',
      });
    }

    const user = await User.findById(id);
    if (!user) {
      return res.status(404).json({
        success: false,
        message: 'User not found.',
      });
    }

    // Find and remove reviews authored by this user so no dangling references remain
    const userReviews = await Review.find({ userId: id }).select('_id').lean();
    const deletedReviewIds = userReviews.map((r) => String(r._id));

    await Promise.all([
      deletedReviewIds.length > 0 ? Review.deleteMany({ userId: id }) : Promise.resolve(),
      User.findByIdAndDelete(id),
    ]);

    const io = req.app.get('io');
    if (io) {
      deletedReviewIds.forEach((reviewId) => {
        io.emit('reviewDeleted', { reviewId, adminAction: true });
      });
      io.emit('userDeleted', { userId: id, deletedReviewIds });
      console.log(
        `[Owner Action] Permanently deleted user ${id} and ${deletedReviewIds.length} associated review(s).`
      );
    }

    return res.status(200).json({
      success: true,
      message:
        deletedReviewIds.length > 0
          ? `User and ${deletedReviewIds.length} associated review(s) permanently deleted from the database.`
          : 'User permanently deleted from the database.',
      userId: id,
      deletedReviewIds,
    });
  } catch (error) {
    console.error('Owner delete user error:', error);
    return res.status(500).json({
      success: false,
      message: 'Failed to delete user.',
    });
  }
};

// ==========================================
// OWNER ACCOUNT (collection: owner)
// ==========================================

/**
 * @desc Owner: Get current owner document details
 * @route GET /api/admin/owner/me
 * @access Private (Owner only)
 */
export const getOwnerAccount = async (req, res) => {
  try {
    const owner = await Owner.findById(req.owner._id).select('-password').lean();
    if (!owner) {
      return res.status(404).json({
        success: false,
        message: 'Owner account not found.',
      });
    }

    return res.status(200).json({
      success: true,
      owner,
    });
  } catch (error) {
    console.error('Get owner account error:', error);
    return res.status(500).json({
      success: false,
      message: 'Failed to load owner account.',
    });
  }
};

/**
 * @desc Owner: Update own owner account (name, email, optional password)
 * @route PUT /api/admin/owner/me
 * @access Private (Owner only)
 */
export const updateOwnerAccount = async (req, res) => {
  try {
    const owner = await Owner.findById(req.owner._id).select('+password');
    if (!owner) {
      return res.status(404).json({
        success: false,
        message: 'Owner account not found.',
      });
    }

    const { name, email, currentPassword, newPassword } = req.body;

    if (name !== undefined) {
      const trimmed = String(name).trim();
      if (!trimmed) {
        return res.status(400).json({ success: false, message: 'Name cannot be empty.' });
      }
      owner.name = trimmed;
    }

    if (email !== undefined) {
      const normalizedEmail = String(email).toLowerCase().trim();
      const collision = await User.findOne({ email: normalizedEmail }).lean();
      if (collision) {
        return res.status(400).json({
          success: false,
          message: 'That email is already used by a customer account.',
        });
      }
      owner.email = normalizedEmail;
    }

    if (newPassword) {
      if (!currentPassword) {
        return res.status(400).json({
          success: false,
          message: 'Please provide your current password to set a new password.',
        });
      }
      const matches = await owner.matchPassword(currentPassword);
      if (!matches) {
        return res.status(400).json({
          success: false,
          message: 'Current password is incorrect.',
        });
      }
      if (newPassword.length < 6) {
        return res.status(400).json({
          success: false,
          message: 'New password must be at least 6 characters long.',
        });
      }
      owner.password = newPassword;
    }

    await owner.save();

    const token = owner.getSignedJwtToken();
    return res.status(200).json({
      success: true,
      message: 'Owner account updated successfully.',
      token,
      owner: {
        _id: owner._id,
        name: owner.name,
        email: owner.email,
        role: 'owner',
        accountType: 'owner',
        createdAt: owner.createdAt,
      },
    });
  } catch (error) {
    console.error('Update owner account error:', error);
    return res.status(500).json({
      success: false,
      message: error.message || 'Failed to update owner account.',
    });
  }
};

/**
 * @desc Owner: Permanently delete own owner account from `owner` collection
 * @route DELETE /api/admin/owner/me
 * @access Private (Owner only)
 */
export const deleteOwnerAccount = async (req, res) => {
  try {
    const ownerId = req.owner._id;
    const deleted = await Owner.findByIdAndDelete(ownerId);

    if (!deleted) {
      return res.status(404).json({
        success: false,
        message: 'Owner account not found.',
      });
    }

    console.log(`[Owner Action] Owner permanently deleted own account ${ownerId} from owner collection.`);

    return res.status(200).json({
      success: true,
      message: 'Your owner account has been permanently deleted from the database.',
      ownerId: String(ownerId),
    });
  } catch (error) {
    console.error('Delete owner account error:', error);
    return res.status(500).json({
      success: false,
      message: 'Failed to delete owner account.',
    });
  }
};

// ==========================================
// DASHBOARD OVERVIEW STATS
// ==========================================

/**
 * @desc Owner: Get dashboard overview statistics across all collections
 * @route GET /api/admin/stats
 * @access Private (Owner only)
 */
export const getAdminStats = async (req, res) => {
  try {
    const isDbConnected = mongoose.connection.readyState === 1;
    const [userCount, reviewCount, quoteCount, ownerCount, reviews] = await Promise.all([
      User.countDocuments(),
      Review.countDocuments(),
      isDbConnected ? Quote.countDocuments() : Promise.resolve(getMemoryQuotes().length),
      Owner.countDocuments(),
      Review.find().select('rating'),
    ]);

    let sum = 0;
    reviews.forEach((r) => {
      sum += Number(r.rating) || 0;
    });
    const avgRating = reviews.length > 0 ? Number((sum / reviews.length).toFixed(1)) : 0;

    return res.status(200).json({
      success: true,
      stats: {
        totalUsers: userCount,
        totalReviews: reviewCount,
        totalQuotes: quoteCount,
        totalOwners: ownerCount,
        averageRating: avgRating,
      },
    });
  } catch (error) {
    console.error('Owner stats error:', error);
    return res.status(500).json({
      success: false,
      message: 'Failed to retrieve dashboard statistics.',
    });
  }
};
