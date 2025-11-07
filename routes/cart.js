const express = require('express');
const router = express.Router();
const { auth } = require('../middleware/auth');
const Product = require('../models/Product');
const Order = require('../models/Order');

// Checkout - expects items: [{ productId, qty }]
router.post('/checkout', auth, async (req, res) => {
  try {
    const items = req.body.items || [];
    if (!items.length) return res.status(400).json({ message:'Cart empty' });
    const detailed = [];
    let total = 0;
    for (const it of items) {
      const p = await Product.findById(it.productId);
      if (!p) return res.status(400).json({ message:'Product missing' });
      if (p.stock < it.qty) return res.status(400).json({ message:`Insufficient stock for ${p.name}` });
      detailed.push({ product:p._id, name:p.name, price:p.price, qty: it.qty });
      total += p.price * it.qty;
      p.stock = p.stock - it.qty;
      await p.save();
    }
    const order = await Order.create({ user: req.user._id, items: detailed, total });
    res.json({ message:'Order placed', orderId: order._id });
  } catch(err){ res.status(500).json({ message:err.message }); }
});

module.exports = router;
