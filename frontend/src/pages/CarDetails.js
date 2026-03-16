import React, { useEffect, useState, useContext } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { API } from '../utils/api';
import { AuthContext } from '../context/AuthContext';

export default function CarDetails() {
  const { id } = useParams();
  const [car, setCar] = useState(null);
  const [start, setStart] = useState('');
  const [end, setEnd] = useState('');
  const navigate = useNavigate();
  const { token } = useContext(AuthContext);

  useEffect(() => {
    fetch(`${API}/cars/${id}`)
      .then((r) => r.json())
      .then(setCar);
  }, [id]);

  function daysBetween(s, e) {
    const a = new Date(s);
    const b = new Date(e);
    const diff = Math.ceil((b - a) / (1000 * 60 * 60 * 24));
    return diff > 0 ? diff : 0;
  }

  async function book() {
    const t = token || localStorage.getItem('token');
    if (!t) {
      alert('Please login first');
      navigate('/login');
      return;
    }
    const d = daysBetween(start, end);
    if (!d) {
      alert('Please select valid dates');
      return;
    }
    const total = d * car.pricePerDay;
    const res = await fetch(`${API}/bookings`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Authorization: 'Bearer ' + t
      },
      body: JSON.stringify({
        carId: car._id,
        startDate: start,
        endDate: end,
        total
      })
    });
    if (res.ok) {
      alert('Booking successful');
      navigate('/bookings');
    } else {
      const data = await res.json();
      alert(data.msg || 'Booking failed');
    }
  }

  if (!car) return <div>Loading...</div>;

  return (
    <div className="bg-white rounded p-6 shadow">
      <div className="grid md:grid-cols-2 gap-6">
        <img
          src={car.image}
          alt={car.name}
          className="w-full h-64 object-cover rounded"
        />
        <div>
          <h2 className="text-2xl font-bold">{car.name}</h2>
          <p className="text-gray-600">
            {car.brand} • {car.type}
          </p>
          <p className="mt-2">{car.description}</p>
          <p className="mt-4 font-semibold">${car.pricePerDay} / day</p>

          <div className="mt-4 space-y-2">
            <div>
              <label className="block text-sm text-gray-600">Start date</label>
              <input
                type="date"
                value={start}
                onChange={(e) => setStart(e.target.value)}
                className="p-2 border rounded w-full"
              />
            </div>
            <div>
              <label className="block text-sm text-gray-600">End date</label>
              <input
                type="date"
                value={end}
                onChange={(e) => setEnd(e.target.value)}
                className="p-2 border rounded w-full"
              />
            </div>
            <button
              onClick={book}
              className="mt-2 bg-blue-600 text-white px-4 py-2 rounded"
            >
              Book Now
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
