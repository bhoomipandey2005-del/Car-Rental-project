import React, { useEffect, useState } from 'react';
import { API } from '../utils/api';

export default function AdminDashboard() {
  const [cars, setCars] = useState([]);
  const [bookings, setBookings] = useState([]);
  const [form, setForm] = useState({
    name: '',
    brand: '',
    type: '',
    image: '',
    pricePerDay: 0,
    description: ''
  });

  useEffect(() => {
    const t = localStorage.getItem('token');
    if (t) fetchData(t);
  }, []);

  async function fetchData(t) {
    const resCars = await fetch(`${API}/admin/cars`, {
      headers: { Authorization: 'Bearer ' + t }
    });
    if (resCars.ok) setCars(await resCars.json());

    const resBookings = await fetch(`${API}/admin/bookings`, {
      headers: { Authorization: 'Bearer ' + t }
    });
    if (resBookings.ok) setBookings(await resBookings.json());
  }

  async function addCar(e) {
    e.preventDefault();
    const t = localStorage.getItem('token');
    const res = await fetch(`${API}/admin/car`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Authorization: 'Bearer ' + t
      },
      body: JSON.stringify(form)
    });
    if (res.ok) {
      alert('Car added');
      setForm({
        name: '',
        brand: '',
        type: '',
        image: '',
        pricePerDay: 0,
        description: ''
      });
      fetchData(t);
    } else {
      alert('Failed to add car (are you logged in as admin?)');
    }
  }

  async function delCar(id) {
    const ok = window.confirm('Delete this car?');
    if (!ok) return;
    const t = localStorage.getItem('token');
    const res = await fetch(`${API}/admin/car/${id}`, {
      method: 'DELETE',
      headers: { Authorization: 'Bearer ' + t }
    });
    if (res.ok) fetchData(t);
  }

  return (
    <div className="grid md:grid-cols-2 gap-6">
      <div className="bg-white p-4 rounded shadow">
        <h3 className="font-semibold mb-2">Add Car</h3>
        <form onSubmit={addCar} className="flex flex-col gap-2">
          <input
            required
            placeholder="Name"
            value={form.name}
            onChange={(e) => setForm({ ...form, name: e.target.value })}
            className="p-2 border rounded"
          />
          <input
            placeholder="Brand"
            value={form.brand}
            onChange={(e) => setForm({ ...form, brand: e.target.value })}
            className="p-2 border rounded"
          />
          <input
            placeholder="Type"
            value={form.type}
            onChange={(e) => setForm({ ...form, type: e.target.value })}
            className="p-2 border rounded"
          />
          <input
            placeholder="Image URL"
            value={form.image}
            onChange={(e) => setForm({ ...form, image: e.target.value })}
            className="p-2 border rounded"
          />
          <input
            type="number"
            placeholder="Price per day"
            value={form.pricePerDay}
            onChange={(e) =>
              setForm({ ...form, pricePerDay: Number(e.target.value) })
            }
            className="p-2 border rounded"
          />
          <textarea
            placeholder="Description"
            value={form.description}
            onChange={(e) =>
              setForm({ ...form, description: e.target.value })
            }
            className="p-2 border rounded"
          />
          <button className="bg-blue-600 text-white px-4 py-2 rounded mt-2">
            Add car
          </button>
        </form>
      </div>

      <div className="space-y-4">
        <div className="bg-white p-4 rounded shadow">
          <h3 className="font-semibold mb-2">Manage Cars</h3>
          <div className="space-y-2 max-h-64 overflow-y-auto">
            {cars.map((c) => (
              <div
                key={c._id}
                className="flex justify-between items-center border-b py-2"
              >
                <div>
                  <div className="font-bold">{c.name}</div>
                  <div className="text-sm text-gray-600">
                    {c.brand} • ${c.pricePerDay}/day
                  </div>
                </div>
                <button
                  onClick={() => delCar(c._id)}
                  className="text-sm text-red-600"
                >
                  Delete
                </button>
              </div>
            ))}
            {cars.length === 0 && (
              <div className="text-gray-500 text-sm">No cars yet.</div>
            )}
          </div>
        </div>

        <div className="bg-white p-4 rounded shadow">
          <h3 className="font-semibold mb-2">Manage Bookings</h3>
          <div className="space-y-2 max-h-64 overflow-y-auto text-sm">
            {bookings.map((b) => (
              <div key={b._id} className="border-b py-2">
                <div>Car ID: {b.carId}</div>
                <div>User ID: {b.userId}</div>
                <div>
                  {b.startDate} → {b.endDate} • ${b.total}
                </div>
              </div>
            ))}
            {bookings.length === 0 && (
              <div className="text-gray-500 text-sm">No bookings yet.</div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
