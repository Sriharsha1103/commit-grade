const { OAuth2Client } = require('google-auth-library');
const User = require('../models/user.model');
const { generateToken } = require('../utils/jwt.util');

const client = new OAuth2Client(process.env.GOOGLE_CLIENT_ID);

// @desc    Auth with Google
// @route   POST /api/auth/google
// @access  Public
const googleAuth = async (req, res) => {
  const { token } = req.body;

  try {
    // TODO: Verify Google Token
    // const ticket = await client.verifyIdToken({
    //   idToken: token,
    //   audience: process.env.GOOGLE_CLIENT_ID,
    // });
    // const { name, email, sub } = ticket.getPayload();

    // Mock data for skeleton
    const email = "test@university.edu"; 
    const name = "Test User";
    const sub = "123456789";

    // TODO: Check domain restriction
    // if (!email.endsWith('@university.edu')) {
    //   return res.status(401).json({ message: 'Unauthorized domain' });
    // }

    let user = await User.findOne({ googleId: sub });

    if (!user) {
      // Create new user
      // Determine role based on email or predefined list
      const role = email.includes('faculty') ? 'FACULTY' : 'STUDENT';
      
      user = await User.create({
        googleId: sub,
        email,
        name,
        role
      });
    }

    res.status(200).json({
      _id: user._id,
      name: user.name,
      email: user.email,
      role: user.role,
      token: generateToken(user._id, user.role),
    });
  } catch (error) {
    res.status(400).json({ message: 'Google auth failed', error: error.message });
  }
};

module.exports = { googleAuth };
