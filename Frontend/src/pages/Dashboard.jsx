import { useEffect, useState } from "react";
import { api } from "../lib/axios";
import Button from "../components/Button";

/**
 * Dashboard:
 * - Shows user info and bookings
 * - Requires auth token in localStorage
 */
export default function Dashboard() {
  const [user, setUser] = useState(null);
  const [bookings, setBookings] = useState([]);

  useEffect(() => {
    // Fetch profile and bookings (placeholders)
    api.get("/auth/me").then(res => setUser(res.data)).catch(() => setUser(null));
    api.get("/bookings").then(res => setBookings(res.data || [])).catch(() => setBookings([]));
  }, []);

  const logout = () => {
    localStorage.removeItem("ee_token");
    window.location.href = "/login";
  };

  return (
    <div className="max-w-7xl mx-auto px-4 py-10">
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-bold text-gray-900">Dashboard</h1>
        <Button variant="outline" onClick={logout}>Logout</Button>
      </div>

      <div className="mt-6 grid gap-6 lg:grid-cols-3">
        <div className="bg-white rounded-xl shadow-soft p-6">
          <h3 className="font-semibold">Profile</h3>
          {user ? (
            <ul className="mt-3 text-sm text-gray-700 space-y-1">
              <li><span className="text-gray-500">Name:</span> {user.name}</li>
              <li><span className="text-gray-500">Email:</span> {user.email}</li>
            </ul>
          ) : (
            <p className="text-gray-600 mt-2">Not logged in.</p>
          )}
        </div>

        <div className="bg-white rounded-xl shadow-soft p-6 lg:col-span-2">
          <h3 className="font-semibold">Your Bookings</h3>
          <div className="mt-3 space-y-3">
            {bookings.length === 0 ? (
              <p className="text-gray-600">No bookings found.</p>
            ) : (
              bookings.map((b) => (
                <div key={b._id} className="border rounded p-3 flex items-center justify-between">
                  <div>
                    <p className="font-medium">{b.event?.title ?? "Event"}</p>
                    <p className="text-gray-600 text-sm">
                      Tickets: {b.tickets} • {new Date(b.createdAt).toLocaleString()}
                    </p>
                  </div>
                  <span className="font-semibold">₹{(b.tickets || 0) * (b.event?.price || 0)}</span>
                </div>
              ))
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
