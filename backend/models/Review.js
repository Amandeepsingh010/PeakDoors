import mongoose from 'mongoose';

const reviewSchema = new mongoose.Schema(
  {
    userId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: [true, 'Review must be associated with an authenticated customer'],
    },
    rating: {
      type: Number,
      required: [true, 'Star rating (1-5) is required'],
      min: [1, 'Rating must be at least 1 star'],
      max: [5, 'Rating cannot exceed 5 stars'],
    },
    comment: {
      type: String,
      required: [true, 'Review text/comment is required'],
      trim: true,
      maxlength: [3000, 'Comment cannot exceed 3000 characters'],
    },
    title: {
      type: String,
      trim: true,
      default: '',
      maxlength: [150, 'Title cannot exceed 150 characters'],
    },
    serviceType: {
      type: String,
      trim: true,
      default: 'Garage Door Service',
    },
    location: {
      type: String,
      trim: true,
      default: 'British Columbia',
    },
  },
  {
    timestamps: true, // Automatically manages createdAt and updatedAt
  }
);

// Index to quickly fetch reviews sorted by newest
reviewSchema.index({ createdAt: -1 });

const Review = mongoose.models.Review || mongoose.model('Review', reviewSchema);

export default Review;

