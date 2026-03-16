const mongoose = require('mongoose');
const BookingSchema = new mongoose.Schema({
  userId: String,
  carId: String,
  startDate: String,
  endDate: String,
  total: Number,
  status: { type: String, default: 'Pending' },
  createdAt: { type: Date, default: Date.now }
});
module.exports = mongoose.model('Booking', BookingSchema);
