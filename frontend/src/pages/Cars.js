import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { API } from '../utils/api';

export default function Cars() {
  const [cars, setCars] = useState([]);
  const [filters, setFilters] = useState({
    brand: '',
    type: '',
    minPrice: '',
    maxPrice: ''
  });

  useEffect(() => {
    fetchCars();
    // eslint-disable-next-line
  }, []);

  async function fetchCars() {
    const params = new URLSearchParams();
    Object.entries(filters).forEach(([key, value]) => {
      if (value) params.append(key, value);
    });
    const res = await fetch(`${API}/cars?` + params.toString());
    const data = await res.json();
    setCars(data);
  }

  function handleChange(e) {
    setFilters((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  }

  return (
    <div>
      <div className="mb-4 p-4 bg-white rounded shadow">
        <h2 className="font-semibold mb-2">Filters</h2>
        <div className="flex flex-wrap gap-2">
          <input
            name="brand"
            placeholder="Brand"
            value={filters.brand}
            onChange={handleChange}
            className="p-2 border rounded"
          />
          <input
            name="type"
            placeholder="Type"
            value={filters.type}
            onChange={handleChange}
            className="p-2 border rounded"
          />
          <input
            name="minPrice"
            placeholder="Min price"
            value={filters.minPrice}
            onChange={handleChange}
            className="p-2 border rounded"
          />
          <input
            name="maxPrice"
            placeholder="Max price"
            value={filters.maxPrice}
            onChange={handleChange}
            className="p-2 border rounded"
          />
          <button
            onClick={fetchCars}
            className="bg-blue-600 text-white px-4 py-2 rounded"
          >
            Apply
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {cars.map((car) => (
          <div key={car._id} className="bg-white rounded shadow p-4 flex flex-col">
            <img
              src={car.image}
              alt={car.name}
              className="w-full h-40 object-cover rounded"
            />
            <h3 className="mt-2 font-bold">{car.name}</h3>
            <p className="text-gray-600">
              {car.brand} • {car.type}
            </p>
            <p className="mt-2 font-semibold">${car.pricePerDay} / day</p>
            <div className="mt-3">
              <Link
                className="inline-block bg-green-600 text-white px-3 py-1 rounded text-sm"
                to={`/cars/${car._id}`}
              >
                View &amp; Book
              </Link>
            </div>
          </div>
        ))}
        {cars.length === 0 && (
          <div className="col-span-full text-center text-gray-500">
            No cars found with current filters.
          </div>
        )}
      </div>
    </div>
  );
}
