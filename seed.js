/**
 * Seed script: creates an admin user and some products.
 * Usage: node seed.js
 */
require('dotenv').config();
const mongoose = require('mongoose');
const bcrypt = require('bcryptjs');
const User = require('./models/User');
const Product = require('./models/Product');

mongoose.connect(process.env.MONGODB_URI || 'mongodb://localhost:27017/ecommerce', { useNewUrlParser:true, useUnifiedTopology:true })
  .then(async ()=> {
    console.log('Connected');
    await User.deleteMany();
    await Product.deleteMany();
    const adminPass = await bcrypt.hash('admin123', 10);
    await User.create({ name:'Admin', email:'admin@example.com', password:adminPass, role:'admin' });
    await User.create({ name:'Test User', email:'user@example.com', password:await bcrypt.hash('user123',10), role:'user' });
    const products = [
      { name:'Minimal Lamp', price:29.99, description:'A soft-glow desktop lamp.', stock:10, image:'https://images.unsplash.com/photo-1519710164239-da123dc03ef4' },
      { name:'Ceramic Mug', price:12.50, description:'Handmade ceramic mug.', stock:20, image:'https://images.unsplash.com/photo-1509042239860-f550ce710b93' },
      { name:'Wooden Tray', price:45.00, description:'Oak serving tray.', stock:5, image:'https://images.unsplash.com/photo-1503602642458-232111445657' }
    ];
    await Product.insertMany(products);
    console.log('Seed done. Admin: admin@example.com / admin123');
    process.exit(0);
  })
  .catch(err => { console.error(err); process.exit(1); });
