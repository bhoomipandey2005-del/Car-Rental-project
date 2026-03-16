/*
Run this script after installing backend deps to seed DB with sample cars and an admin user:
node seed.js
*/
const mongoose = require('mongoose');
const connect = require('./config/db');
const User = require('./models/User');
const Car = require('./models/Car');
const bcrypt = require('bcryptjs');

async function seed(){
  await connect();
  await User.deleteMany({});
  await Car.deleteMany({});
  const adminPass = bcrypt.hashSync('admin123', 10);
  await User.create({ name: 'Admin', email: 'admin@example.com', password: adminPass, isAdmin: true });
  await User.create({ name: 'Demo User', email: 'user@example.com', password: bcrypt.hashSync('user123',10) });
  const cars = [
    { name: 'Toyota Corolla', brand: 'Toyota', type: 'Sedan', image: 'https://placehold.co/600x400?text=Toyota+Corolla', pricePerDay: 40, description: 'Reliable sedan', features: ['AC','Automatic'] },
    { name: 'Honda Civic', brand: 'Honda', type: 'Sedan', image: 'https://placehold.co/600x400?text=Honda+Civic', pricePerDay: 50, description: 'Comfortable ride', features: ['AC','Manual'] },
    { name: 'Ford Ranger', brand: 'Ford', type: 'Truck', image: 'https://placehold.co/600x400?text=Ford+Ranger', pricePerDay: 80, description: 'Powerful pickup', features: ['4x4','Diesel'] }
  ];
  await Car.insertMany(cars);
  console.log('Seeded data');
  process.exit(0);
}

seed().catch(e=>{console.error(e); process.exit(1);});
