import jwt from 'jsonwebtoken';
import User from '../models/User.js';
import Owner from '../models/Owner.js';

/**
 * Protect routes - Verify JWT token and attach authenticated owner or customer
 */
export const protect = async (req, res, next) => {
  let token;

  if (
    req.headers.authorization &&
    req.headers.authorization.startsWith('Bearer ')
  ) {
    token = req.headers.authorization.split(' ')[1];
  } else if (req.cookies && req.cookies.token) {
    token = req.cookies.token;
  }

  if (!token) {
    return res.status(401).json({
      success: false,
      message: 'Access denied. Please log in to perform this action.',
    });
  }

  try {
    const decoded = jwt.verify(
      token,
      process.env.JWT_SECRET || 'peakdoors_jwt_super_secret_key_2026_british_columbia'
    );

    if (decoded.accountType === 'owner' || decoded.role === 'owner') {
      const owner = await Owner.findById(decoded.id).select('-password');
      if (!owner) {
        return res.status(401).json({
          success: false,
          message: 'This owner account no longer exists.',
        });
      }

      req.owner = owner;
      req.user = owner;
      req.accountType = 'owner';
      req.isOwnerAccount = true;
      return next();
    }

    const user = await User.findById(decoded.id).select('-password');

    if (!user) {
      return res.status(401).json({
        success: false,
        message: 'The user belonging to this token no longer exists.',
      });
    }

    req.user = user;
    req.accountType = 'user';
    req.isOwnerAccount = false;
    next();
  } catch (error) {
    console.error('JWT Verification Error:', error.message);
    return res.status(401).json({
      success: false,
      message: 'Invalid or expired session. Please log in again.',
    });
  }
};

/**
 * Owner authorization middleware - Strictly allows ONLY the singleton document in the `owner` collection
 */
export const isOwner = (req, res, next) => {
  if (!req.isOwnerAccount || !req.owner || req.owner.role !== 'owner') {
    return res.status(403).json({
      success: false,
      message: 'Forbidden. Only the Peakdoors owner account can perform this action.',
    });
  }
  next();
};

// Keep isAdmin alias pointing to strict owner-only check
export const isAdmin = isOwner;
