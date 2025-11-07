const express = require('express');
const router = express.Router();
const { auth, adminOnly } = require('../middleware/auth');
const Product = require('../models/Product');

// Add product
router.post('/products', auth, adminOnly, async (req, res) => {
  const { name, price, description, stock, image } = req.body;
  const prod = await Product.create({ name, price, description, stock, image });
  res.json(prod);
});

// Edit
router.put('/products/:id', auth, adminOnly, async (req, res) => {
  const updated = await Product.findByIdAndUpdate(req.params.id, req.body, { new:true });
  res.json(updated);
});

// Delete
router.delete('/products/:id', auth, adminOnly, async (req, res) => {
  await Product.findByIdAndDelete(req.params.id);
  res.json({ message:'Deleted' });
});

// List
router.get('/products', auth, adminOnly, async (req, res) => {
  const all = await Product.find();
  res.json(all);
});

module.exports = router;
