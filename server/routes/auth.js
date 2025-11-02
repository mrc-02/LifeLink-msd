const express = require('express');
const { body } = require('express-validator');
const router = express.Router();
const { register, login, forgotPassword, resetPassword, validateResetToken } = require('../controllers/authController');
const { authLimiter, forgotLimiter } = require('../middleware/rateLimiter');
const validateRequest = require('../middleware/validateRequest');

// Register a new user (rate limited)
router.post(
  '/register',
  authLimiter,
  [
    body('name').notEmpty().withMessage('Name is required'),
    body('email').isEmail().withMessage('Valid email is required'),
    body('password').isLength({ min: 6 }).withMessage('Password must be at least 6 characters'),
  ],
  validateRequest,
  register
);

// Login (rate limited)
router.post(
  '/login',
  authLimiter,
  [
    body('email').isEmail().withMessage('Valid email is required'),
    body('password').notEmpty().withMessage('Password is required'),
  ],
  validateRequest,
  login
);

// Forgot password - request reset link (tighter limit)
router.post(
  '/forgot-password',
  forgotLimiter,
  [body('email').isEmail().withMessage('Valid email is required')],
  validateRequest,
  forgotPassword
);

// Reset password using token
router.post(
  '/reset-password/:token',
  [body('password').isLength({ min: 6 }).withMessage('Password must be at least 6 characters')],
  validateRequest,
  resetPassword
);

// Validate reset token (used by frontend before showing reset UI)
router.get('/validate-reset-token/:token', validateResetToken);

module.exports = router;
