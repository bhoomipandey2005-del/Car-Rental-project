const router = require('express').Router();
const Booking = require('../models/Booking');
const auth = require('../middleware/auth');

// Create booking (auth required)
router.post('/', auth, async (req, res) => {
  try{
    const { carId, startDate, endDate, total } = req.body;
    const booking = await Booking.create({ userId: req.user.id, carId, startDate, endDate, total });
    res.json(booking);
  }catch(err){ res.status(500).json({ msg: err.message }); }
});

// Get bookings for logged in user
router.get('/', auth, async (req, res) => {
  try{
    const bookings = await Booking.find({ userId: req.user.id });
    res.json(bookings);
  }catch(err){ res.status(500).json({ msg: err.message }); }
});

module.exports = router;
