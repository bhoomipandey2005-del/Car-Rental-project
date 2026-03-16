const mongoose = require('mongoose');
const CarSchema = new mongoose.Schema({
  name: String,
  brand: String,
  type: String,
  image: String, // URL to image
  pricePerDay: Number,
  description: String,
  features: [String],
  available: { type: Boolean, default: true }
});
module.exports = mongoose.model('Car', CarSchema);
