const jwt = require('jsonwebtoken');
const bcrypt = require('bcrypt');

// @desc    Admin Login
// @route   POST /api/auth/login
// @access  Public
const login = async (req, res) => {
  const { email, password } = req.body;

  try {
    // Check for user
    if (email !== process.env.ROOT_EMAIL) {
      return res.status(401).json({ success: false, message: 'Invalid credentials' });
    }

    // Since we only have root user from env, we will compare password with env password.
    // However, the rule states to store hash in memory and use bcrypt compare. 
    // We can just hash the process.env.ROOT_PASSWORD and compare incoming password with the hash.
    const rootHash = await bcrypt.hash(process.env.ROOT_PASSWORD, 10);
    const isMatch = await bcrypt.compare(password, rootHash);

    if (!isMatch) {
      return res.status(401).json({ success: false, message: 'Invalid credentials' });
    }

    // Generate token
    const token = jwt.sign({ role: 'admin' }, process.env.JWT_SECRET, {
      expiresIn: '1d',
    });

    res.status(200).json({
      success: true,
      message: 'Logged in successfully',
      data: { token }
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({ success: false, message: 'Server error' });
  }
};

module.exports = { login };
