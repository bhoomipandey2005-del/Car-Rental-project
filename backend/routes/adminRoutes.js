const router = require('express').Router();
const auth = require('../middleware/auth');
const Car = require('../models/Car');
const Booking = require('../models/Booking');

// Admin only routes - auth ensures token; check isAdmin
router.post('/car', auth, async (req, res) => {
  try{
    if(!req.user.isAdmin) return res.status(403).json({ msg: 'Forbidden' });
    const car = await Car.create(req.body);
    res.json(car);
  }catch(err){ res.status(500).json({ msg: err.message }); }
});

router.get('/cars', auth, async (req, res) => {
  try{
    if(!req.user.isAdmin) return res.status(403).json({ msg: 'Forbidden' });
    const cars = await Car.find();
    res.json(cars);
  }catch(err){ res.status(500).json({ msg: err.message }); }
});

router.delete('/car/:id', auth, async (req, res) => {
  try{
    if(!req.user.isAdmin) return res.status(403).json({ msg: 'Forbidden' });
    const c = await Car.findByIdAndDelete(req.params.id);
    res.json(c);
  }catch(err){ res.status(500).json({ msg: err.message }); }
});

router.get('/bookings', auth, async (req, res) => {
  try{
    if(!req.user.isAdmin) return res.status(403).json({ msg: 'Forbidden' });
    const bookings = await Booking.find();
    res.json(bookings);
  }catch(err){ res.status(500).json({ msg: err.message }); }
});

module.exports = router;
