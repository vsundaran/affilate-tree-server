const express = require('express');
const { check, validationResult } = require('express-validator');
const { login } = require('../controllers/authController');

const router = express.Router();

router.post(
  '/login',
  [
    check('email', 'Please include a valid email').isEmail(),
    check('password', 'Password is required').exists(),
  ],
  (req, res, next) => {
    // Check for validation errors
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({ success: false, message: 'Validation failed', error: errors.array()[0] });
    }
    next();
  },
  login
);

module.exports = router;
