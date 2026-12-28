import mongoose from 'mongoose';
import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';

const ownerSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: [true, 'Please provide your full name'],
      trim: true,
      maxlength: [100, 'Name cannot exceed 100 characters'],
    },
    email: {
      type: String,
      required: [true, 'Please provide your email address'],
      unique: true,
      trim: true,
      lowercase: true,
      match: [
        /^\w+([.-]?\w+)*@\w+([.-]?\w+)*(\.\w{2,})+$/,
        'Please provide a valid email address',
      ],
    },
    password: {
      type: String,
      required: [true, 'Please provide a password'],
      minlength: [6, 'Password must be at least 6 characters long'],
      select: false,
    },
    role: {
      type: String,
      enum: ['owner'],
      default: 'owner',
      immutable: true,
    },
    // Guarantees at the MongoDB unique-index level that ONLY ONE owner document can exist
    singletonKey: {
      type: String,
      default: 'PRIMARY_OWNER',
      unique: true,
      immutable: true,
    },
  },
  {
    timestamps: true,
    collection: 'owner',
  }
);

// Hash password before saving
ownerSchema.pre('save', async function (next) {
  if (!this.isModified('password')) {
    return next();
  }
  const salt = await bcrypt.genSalt(10);
  this.password = await bcrypt.hash(this.password, salt);
  next();
});

// Match entered password with hashed password in database
ownerSchema.methods.matchPassword = async function (enteredPassword) {
  return await bcrypt.compare(enteredPassword, this.password);
};

// Generate JWT token identifying this account as the singleton owner
ownerSchema.methods.getSignedJwtToken = function () {
  return jwt.sign(
    { id: this._id, role: 'owner', accountType: 'owner' },
    process.env.JWT_SECRET || 'peakdoors_jwt_super_secret_key_2026_british_columbia',
    {
      expiresIn: process.env.JWT_EXPIRE || '30d',
    }
  );
};

const Owner = mongoose.models.Owner || mongoose.model('Owner', ownerSchema);

export default Owner;
