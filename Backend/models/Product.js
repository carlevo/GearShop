const mongoose = require('mongoose');

const CATEGORIES = ['mouse', 'keyboard', 'headset', 'chair', 'monitor', 'accessory'];

const productSchema = new mongoose.Schema({
  name:        { type: String, required: true, trim: true },
  description: { type: String, required: true },
  price:       { type: Number, required: true, min: 0 },
  category:    { type: String, required: true, enum: CATEGORIES },
  brand:       { type: String, required: true, trim: true },
  stock:       { type: Number, required: true, min: 0, default: 0 },
  images:      [String],
  rating:      { type: Number, default: 0, min: 0, max: 5 },
  reviewCount: { type: Number, default: 0 },
  featured:    { type: Boolean, default: false },
}, { timestamps: true });

productSchema.index({ name: 'text', description: 'text', brand: 'text' });

module.exports = mongoose.model('Product', productSchema);
