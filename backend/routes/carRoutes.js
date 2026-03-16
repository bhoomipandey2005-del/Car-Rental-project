const router = require('express').Router();
const Car = require('../models/Car');

// GET all cars with optional query filters: brand, type, minPrice, maxPrice, available
router.get('/', async (req, res) => {
  try{
    const q = {};
    if(req.query.brand) q.brand = req.query.brand;
    if(req.query.type) q.type = req.query.type;
    if(req.query.available) q.available = req.query.available === 'true';
    if(req.query.minPrice || req.query.maxPrice){
      q.pricePerDay = {};
      if(req.query.minPrice) q.pricePerDay.$gte = Number(req.query.minPrice);
      if(req.query.maxPrice) q.pricePerDay.$lte = Number(req.query.maxPrice);
    }
    const cars = await Car.find(q);
    res.json(cars);
  }catch(err){
    res.status(500).json({ msg: err.message });
  }
});

// GET car by id
router.get('/:id', async (req, res) => {
  try{
    const car = await Car.findById(req.params.id);
    res.json(car);
  }catch(err){ res.status(500).json({ msg: err.message }); }
});

module.exports = router;
