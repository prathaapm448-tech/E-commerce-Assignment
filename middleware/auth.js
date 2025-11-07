const jwt = require('jsonwebtoken');
const User = require('../models/User');

const auth = async (req, res, next) => {
  const token = req.headers.authorization?.split(' ')[1];
  if (!token) return res.status(401).json({ message:'No token' });
  try {
    const payload = jwt.verify(token, process.env.JWT_SECRET || 'secret');
    req.user = await User.findById(payload.id).select('-password');
    next();
  } catch(err){
    res.status(401).json({ message:'Invalid token' });
  }
};

const adminOnly = (req, res, next) => {
  if (!req.user) return res.status(401).json({ message:'Not authenticated' });
  if (req.user.role !== 'admin') return res.status(403).json({ message:'Admins only' });
  next();
};

module.exports = { auth, adminOnly };
