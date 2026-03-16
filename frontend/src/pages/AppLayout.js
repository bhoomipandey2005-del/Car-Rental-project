import React, { useContext } from 'react';
import { Link, Outlet } from 'react-router-dom';
import { AuthContext } from '../context/AuthContext';

export default function AppLayout() {
  const { user, setUser, setToken } = useContext(AuthContext);

  function logout() {
    setUser(null);
    setToken(null);
    localStorage.removeItem('token');
    localStorage.removeItem('user');
  }

  return (
    <div>
      <header className="bg-white shadow">
        <div className="max-w-6xl mx-auto px-6 py-4 flex justify-between items-center">
          <Link to="/" className="text-2xl font-bold text-blue-600">
            CarRental
          </Link>
          <nav className="space-x-4 text-sm md:text-base">
            <Link to="/cars" className="hover:underline">
              Cars
            </Link>
            {user && (
              <Link to="/bookings" className="hover:underline">
                My Bookings
              </Link>
            )}
            {user && user.isAdmin && (
              <Link to="/admin" className="hover:underline text-red-600">
                Admin
              </Link>
            )}
            {!user ? (
              <>
                <Link to="/login" className="ml-4">
                  Login
                </Link>
                <Link to="/register" className="ml-2">
                  Register
                </Link>
              </>
            ) : (
              <button onClick={logout} className="ml-4 text-red-500">
                Logout
              </button>
            )}
          </nav>
        </div>
      </header>

      <main className="max-w-6xl mx-auto px-6 py-8">
        <Outlet />
      </main>

      <footer className="bg-white mt-12 border-t">
        <div className="max-w-6xl mx-auto px-6 py-6 text-center text-gray-500 text-sm">
          © {new Date().getFullYear()} CarRental · All rights reserved
        </div>
      </footer>
    </div>
  );
}
