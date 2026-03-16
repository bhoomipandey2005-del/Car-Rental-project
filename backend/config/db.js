const mongoose = require('mongoose');

module.exports = function connect(){
  const url = process.env.MONGO_URI || 'mongodb://localhost:27017/car_rental_fullprod';
  mongoose.set('strictQuery', false);
  return mongoose.connect(url)
    .then(()=> console.log('MongoDB connected'))
    .catch(err => console.error('Mongo connect error', err));
};
