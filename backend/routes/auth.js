const express = require('express');
const router = express.Router();
const jwt = require('jsonwebtoken');
const User = require('../models/User'); // Path sahi hona chahiye

// @route   POST api/auth/login
// @desc    Login user & get token
router.post('/login', async (req, res) => {
  const { email, password } = req.body;

  try {
    // 1. Check if user exists
    let user = await User.findOne({ email });
    if (!user) {
      return res.status(400).json({ msg: 'Invalid Credentials' });
    }

    // 2. TEMPORARY PLAIN TEXT CHECK (Bina bcrypt ke testing ke liye)
    if (password !== user.password) {
      return res.status(400).json({ msg: 'Invalid Credentials' });
    }

    // 3. Generate JWT Token
    const payload = { user: { id: user.id, role: user.role } };
    const secret = process.env.JWT_SECRET || 'mySuperSecretKey123';

    jwt.sign(payload, secret, { expiresIn: '1h' }, (err, token) => {
      if (err) throw err;
      res.json({ token, user: { id: user.id, name: user.name, email: user.email, role: user.role } });
    });

  } catch (err) {
    console.error(err.message);
    res.status(500).send('Server error');
  }
});

module.exports = router;