import crypto from 'crypto';
import User from '../models/User.js';
import Owner from '../models/Owner.js';

const formatOwnerPayload = (owner) => ({
  _id: owner._id,
  name: owner.name,
  email: owner.email,
  role: 'owner',
  accountType: 'owner',
  createdAt: owner.createdAt,
});

const formatUserPayload = (user) => ({
  _id: user._id,
  name: user.name,
  email: user.email,
  role: user.role,
  accountType: 'user',
  createdAt: user.createdAt,
});

/**
 * @desc Check whether an owner account already exists and whether owner signup is configured
 * @route GET /api/auth/owner-status
 * @access Public
 */
export const getOwnerStatus = async (req, res) => {
  try {
    const existingOwner = await Owner.exists({});
    return res.status(200).json({
      success: true,
      ownerExists: Boolean(existingOwner),
      configured: Boolean(process.env.OWNER_SECRET_CODE?.trim()),
    });
  } catch (error) {
    console.error('Owner status check error:', error);
    return res.status(500).json({
      success: false,
      message: 'Failed to check owner registration status.',
    });
  }
};

/**
 * @desc Register a new customer
 * @route POST /api/auth/register
 * @access Public
 */
export const register = async (req, res) => {
  try {
    const { name, email, password, confirmPassword } = req.body;

    // Validate required fields
    if (!name || !email || !password) {
      return res.status(400).json({
        success: false,
        message: 'Please provide full name, email, and password.',
      });
    }

    if (confirmPassword !== undefined && password !== confirmPassword) {
      return res.status(400).json({
        success: false,
        message: 'Passwords do not match. Please verify both password fields.',
      });
    }

    if (password.length < 6) {
      return res.status(400).json({
        success: false,
        message: 'Password must be at least 6 characters long.',
      });
    }

    const normalizedEmail = email.toLowerCase().trim();

    // Check if email already exists in users or owner collection
    const [userExists, ownerExists] = await Promise.all([
      User.findOne({ email: normalizedEmail }),
      Owner.findOne({ email: normalizedEmail }),
    ]);
    if (userExists || ownerExists) {
      return res.status(400).json({
        success: false,
        message: 'An account with this email address already exists. Please log in instead.',
      });
    }

    // Regular customer signup always creates a customer account
    const user = await User.create({
      name: name.trim(),
      email: normalizedEmail,
      password,
      role: 'customer',
    });

    const token = user.getSignedJwtToken();

    return res.status(201).json({
      success: true,
      message: 'Account created successfully! Welcome to Peakdoors.',
      token,
      user: formatUserPayload(user),
    });
  } catch (error) {
    console.error('Registration error:', error);
    return res.status(500).json({
      success: false,
      message: error.message || 'Server error occurred during registration.',
    });
  }
};

/**
 * @desc Register the SINGLE owner account in the `owner` collection (requires valid OWNER_SECRET_CODE)
 * @route POST /api/auth/register-owner
 * @access Public (Protected by server-side OWNER_SECRET_CODE + singleton constraint)
 */
export const registerOwner = async (req, res) => {
  try {
    const { name, email, password, confirmPassword, ownerCode } = req.body;

    if (!name || !email || !password || !ownerCode) {
      return res.status(400).json({
        success: false,
        message: 'Please provide full name, email, password, and owner access code.',
      });
    }

    if (confirmPassword !== undefined && password !== confirmPassword) {
      return res.status(400).json({
        success: false,
        message: 'Passwords do not match. Please verify both password fields.',
      });
    }

    if (password.length < 6) {
      return res.status(400).json({
        success: false,
        message: 'Password must be at least 6 characters long.',
      });
    }

    const configuredCode = process.env.OWNER_SECRET_CODE?.trim();
    if (!configuredCode) {
      return res.status(503).json({
        success: false,
        message: 'Owner sign up is not configured on the server. Set OWNER_SECRET_CODE in backend/.env and restart the backend server.',
      });
    }

    const providedBuf = Buffer.from(String(ownerCode).trim(), 'utf8');
    const expectedBuf = Buffer.from(configuredCode, 'utf8');
    const codesMatch =
      providedBuf.length === expectedBuf.length &&
      crypto.timingSafeEqual(providedBuf, expectedBuf);

    if (!codesMatch) {
      return res.status(403).json({
        success: false,
        message: 'Invalid owner access code. Please check your code and try again.',
      });
    }

    // Enforce single owner in `owner` collection
    const existingOwner = await Owner.findOne().lean();
    if (existingOwner) {
      return res.status(409).json({
        success: false,
        message: 'An owner account already exists. Only one owner is allowed.',
      });
    }

    const normalizedEmail = email.toLowerCase().trim();

    const existingUser = await User.findOne({ email: normalizedEmail }).lean();
    if (existingUser) {
      return res.status(400).json({
        success: false,
        message: 'This email is already registered as a customer account. Please use a different email for the owner account.',
      });
    }

    const owner = await Owner.create({
      name: name.trim(),
      email: normalizedEmail,
      password,
      role: 'owner',
      singletonKey: 'PRIMARY_OWNER',
    });

    const token = owner.getSignedJwtToken();

    return res.status(201).json({
      success: true,
      message: 'Owner account created successfully! Welcome to the Owner Dashboard.',
      token,
      user: formatOwnerPayload(owner),
    });
  } catch (error) {
    if (error?.code === 11000) {
      return res.status(409).json({
        success: false,
        message: 'An owner account already exists. Only one owner is allowed.',
      });
    }
    console.error('Owner registration error:', error);
    return res.status(500).json({
      success: false,
      message: error.message || 'Server error occurred during owner registration.',
    });
  }
};

/**
 * @desc Authenticate user & get JWT token
 * @route POST /api/auth/login
 * @access Public
 */
export const login = async (req, res) => {
  try {
    const { email, password } = req.body;

    if (!email || !password) {
      return res.status(400).json({
        success: false,
        message: 'Please provide both email and password.',
      });
    }

    const normalizedEmail = email.toLowerCase().trim();

    // 1. Check dedicated `owner` collection first
    const owner = await Owner.findOne({ email: normalizedEmail }).select('+password');
    if (owner) {
      const isOwnerMatch = await owner.matchPassword(password);
      if (!isOwnerMatch) {
        return res.status(401).json({
          success: false,
          message: 'Invalid email address or password.',
        });
      }

      const token = owner.getSignedJwtToken();
      return res.status(200).json({
        success: true,
        message: 'Signed in as Owner!',
        token,
        user: formatOwnerPayload(owner),
      });
    }

    // 2. Otherwise check regular `users` collection
    const user = await User.findOne({ email: normalizedEmail }).select('+password');

    if (!user) {
      return res.status(401).json({
        success: false,
        message: 'Invalid email address or password.',
      });
    }

    const isMatch = await user.matchPassword(password);
    if (!isMatch) {
      return res.status(401).json({
        success: false,
        message: 'Invalid email address or password.',
      });
    }

    const token = user.getSignedJwtToken();

    return res.status(200).json({
      success: true,
      message: 'Logged in successfully!',
      token,
      user: formatUserPayload(user),
    });
  } catch (error) {
    console.error('Login error:', error);
    return res.status(500).json({
      success: false,
      message: 'Server error occurred during login. Please try again.',
    });
  }
};

/**
 * @desc Get currently authenticated user profile
 * @route GET /api/auth/me
 * @access Private
 */
export const getMe = async (req, res) => {
  try {
    if (req.isOwnerAccount) {
      const owner = await Owner.findById(req.owner._id).select('-password');
      if (!owner) {
        return res.status(404).json({
          success: false,
          message: 'Owner account not found.',
        });
      }

      return res.status(200).json({
        success: true,
        user: formatOwnerPayload(owner),
      });
    }

    const user = await User.findById(req.user._id).select('-password');
    if (!user) {
      return res.status(404).json({
        success: false,
        message: 'User account not found.',
      });
    }

    return res.status(200).json({
      success: true,
      user: formatUserPayload(user),
    });
  } catch (error) {
    console.error('Get profile error:', error);
    return res.status(500).json({
      success: false,
      message: 'Failed to retrieve user profile.',
    });
  }
};

/**
 * @desc Update user or owner profile (Name, Email for owner, or Password)
 * @route PUT /api/auth/profile
 * @access Private
 */
export const updateProfile = async (req, res) => {
  try {
    const account = req.isOwnerAccount
      ? await Owner.findById(req.owner._id).select('+password')
      : await User.findById(req.user._id).select('+password');

    if (!account) {
      return res.status(404).json({
        success: false,
        message: 'Account not found.',
      });
    }

    if (req.body.name) {
      account.name = req.body.name.trim();
    }

    if (req.isOwnerAccount && req.body.email) {
      const normalizedEmail = req.body.email.toLowerCase().trim();
      const collision = await User.findOne({ email: normalizedEmail }).lean();
      if (collision) {
        return res.status(400).json({
          success: false,
          message: 'That email is already used by a customer account.',
        });
      }
      account.email = normalizedEmail;
    }

    // If changing password, verify current password
    if (req.body.newPassword) {
      if (!req.body.currentPassword) {
        return res.status(400).json({
          success: false,
          message: 'Please provide your current password to set a new password.',
        });
      }

      const isCurrentMatch = await account.matchPassword(req.body.currentPassword);
      if (!isCurrentMatch) {
        return res.status(400).json({
          success: false,
          message: 'Current password is incorrect.',
        });
      }

      if (req.body.newPassword.length < 6) {
        return res.status(400).json({
          success: false,
          message: 'New password must be at least 6 characters long.',
        });
      }

      account.password = req.body.newPassword;
    }

    await account.save();

    const token = account.getSignedJwtToken();

    return res.status(200).json({
      success: true,
      message: 'Profile updated successfully.',
      token,
      user: req.isOwnerAccount ? formatOwnerPayload(account) : formatUserPayload(account),
    });
  } catch (error) {
    console.error('Update profile error:', error);
    return res.status(500).json({
      success: false,
      message: error.message || 'Failed to update profile.',
    });
  }
};

/**
 * @desc Initiate Forgot Password
 * @route POST /api/auth/forgot-password
 * @access Public
 */
export const forgotPassword = async (req, res) => {
  try {
    const { email } = req.body;
    if (!email) {
      return res.status(400).json({
        success: false,
        message: 'Please provide your registered email address.',
      });
    }

    const user = await User.findOne({ email: email.toLowerCase().trim() });
    if (!user) {
      // Do not disclose whether email exists for security
      return res.status(200).json({
        success: true,
        message: 'If an account with that email exists, password reset instructions have been generated.',
      });
    }

    // Generate random reset token
    const resetToken = crypto.randomBytes(20).toString('hex');

    // Hash token and set to resetPasswordToken field
    user.resetPasswordToken = crypto
      .createHash('sha256')
      .update(resetToken)
      .digest('hex');

    // Set expire (1 hour)
    user.resetPasswordExpire = Date.now() + 60 * 60 * 1000;

    await user.save({ validateBeforeSave: false });

    console.log(`[Password Reset Token for ${user.email}]: ${resetToken}`);

    return res.status(200).json({
      success: true,
      message: 'Password reset instructions generated. Please check your email or proceed with reset.',
      resetToken, // Provided for direct UI reset testing
    });
  } catch (error) {
    console.error('Forgot password error:', error);
    return res.status(500).json({
      success: false,
      message: 'Could not process forgot password request.',
    });
  }
};

/**
 * @desc Reset Password using token
 * @route POST /api/auth/reset-password
 * @access Public
 */
export const resetPassword = async (req, res) => {
  try {
    const { token, newPassword } = req.body;

    if (!token || !newPassword) {
      return res.status(400).json({
        success: false,
        message: 'Please provide reset token and your new password.',
      });
    }

    if (newPassword.length < 6) {
      return res.status(400).json({
        success: false,
        message: 'New password must be at least 6 characters long.',
      });
    }

    // Hash token to compare with database
    const resetPasswordToken = crypto
      .createHash('sha256')
      .update(token)
      .digest('hex');

    const user = await User.findOne({
      resetPasswordToken,
      resetPasswordExpire: { $gt: Date.now() },
    });

    if (!user) {
      return res.status(400).json({
        success: false,
        message: 'Invalid or expired password reset token.',
      });
    }

    // Set new password
    user.password = newPassword;
    user.resetPasswordToken = undefined;
    user.resetPasswordExpire = undefined;

    await user.save();

    const jwtToken = user.getSignedJwtToken();

    return res.status(200).json({
      success: true,
      message: 'Password reset successfully! You are now logged in.',
      token: jwtToken,
      user: {
        _id: user._id,
        name: user.name,
        email: user.email,
        role: user.role,
      },
    });
  } catch (error) {
    console.error('Reset password error:', error);
    return res.status(500).json({
      success: false,
      message: 'Failed to reset password.',
    });
  }
};
