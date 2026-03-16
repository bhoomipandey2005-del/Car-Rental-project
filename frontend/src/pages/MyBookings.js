import React, { useEffect, useState, useContext } from 'react';
import { API } from '../utils/api';
import { AuthContext } from '../context/AuthContext';

export default function MyBookings() {
  const { token } = useContext(AuthContext);
  const [bookings, setBookings] = useState([]);

  useEffect(() => {
    const t = token || localStorage.getItem('token');
    if (t) fetchBookings(t);
    // eslint-disable-next-line
  }, []);

  async function fetchBookings(t) {
    const res = await fetch(`${API}/bookings`, {
      headers: { Authorization: 'Bearer ' + t }
    });
    const data = await res.json();
    setBookings(data);
  }

  return (
    <div>
      <h2 className="text-xl font-semibold mb-4">My Bookings</h2>
      <div className="space-y-3">
        {bookings.length === 0 && (
          <div className="bg-white p-4 rounded shadow">
            You have no bookings yet.
          </div>
        )}
        {bookings.map((b) => (
          <div
            key={b._id}
            className="bg-white p-4 rounded shadow flex justify-between"
          >
            <div>
              <div className="font-semibold">Car ID: {b.carId}</div>
              <div className="text-sm text-gray-600">
                {b.startDate} → {b.endDate}
              </div>
            </div>
            <div className="text-right">
              <div className="font-bold">${b.total}</div>
              <div className="text-xs text-gray-500">{b.status}</div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
