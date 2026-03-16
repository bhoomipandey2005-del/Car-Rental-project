import React from 'react';
import { Link } from 'react-router-dom';

export default function Home() {
  return (
    <div>
      <section className="bg-white rounded-lg p-8 shadow">
        <h1 className="text-4xl font-bold text-blue-600">Find your perfect ride</h1>
        <p className="text-gray-600 mt-2">
          Choose your pickup location, dates, and explore a wide range of vehicles.
        </p>

        <div className="mt-6 grid grid-cols-1 md:grid-cols-3 gap-4">
          <input placeholder="Pickup location" className="p-2 border rounded" />
          <input type="date" className="p-2 border rounded" />
          <input type="date" className="p-2 border rounded" />
        </div>

        <div className="mt-6">
          <Link
            to="/cars"
            className="inline-block bg-blue-600 text-white px-6 py-3 rounded shadow hover:bg-blue-700"
          >
            Search Cars
          </Link>
        </div>
      </section>

      <section className="mt-8">
        <h2 className="text-2xl font-semibold mb-4">Featured Vehicles</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {[1, 2, 3].map((i) => (
            <div key={i} className="bg-white p-4 rounded shadow">
              <img
                src={`https://placehold.co/600x400?text=Car+${i}`}
                alt={`Car ${i}`}
                className="w-full h-40 object-cover rounded"
              />
              <h3 className="mt-2 font-bold">Featured Car {i}</h3>
              <p className="text-gray-600">$50 / day</p>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
