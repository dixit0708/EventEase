import { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { api } from "../lib/axios";
import Button from "../components/Button";

/**
 * BookingForm:
 * - Full-page booking with summary
 * - Posts to /api/bookings
 */
export default function BookingForm() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [event, setEvent] = useState(null);
  const [form, setForm] = useState({ name: "", email: "", tickets: 1 });

  useEffect(() => {
    api.get(`/events/${id}`).then(res => setEvent(res.data)).catch(() => setEvent(null));
  }, [id]);

  const submit = async (e) => {
    e.preventDefault();
    try {
      await api.post("/bookings", { ...form, eventId: id });
      navigate("/dashboard");
    } catch {
      alert("Booking failed");
    }
  };

  if (!event) {
    return (
      <div className="max-w-4xl mx-auto px-4 py-10">
        <p className="text-red-600">Event not found</p>
      </div>
    );
  }

  const total = (Number(form.tickets) || 0) * (Number(event.price) || 0);

  return (
    <div className="max-w-4xl mx-auto px-4 py-8 grid gap-6 lg:grid-cols-2">
      <div className="bg-white rounded-xl shadow-soft p-6">
        <h2 className="text-xl font-bold">Booking Details</h2>
        <p className="text-gray-600 mt-1">Fill your details to confirm reservation</p>

        <form onSubmit={submit} className="mt-4 space-y-3">
          <input
            name="name"
            value={form.name}
            onChange={(e) => setForm({ ...form, [e.target.name]: e.target.value })}
            placeholder="Your name"
            required
            className="w-full border border-gray-300 rounded px-3 py-2"
          />
          <input
            type="email"
            name="email"
            value={form.email}
            onChange={(e) => setForm({ ...form, [e.target.name]: e.target.value })}
            placeholder="Email address"
            required
            className="w-full border border-gray-300 rounded px-3 py-2"
          />
          <input
            type="number"
            min={1}
            name="tickets"
            value={form.tickets}
            onChange={(e) => setForm({ ...form, [e.target.name]: Number(e.target.value) })}
            placeholder="Tickets"
            required
            className="w-full border border-gray-300 rounded px-3 py-2"
          />
          <Button type="submit" className="w-full">Confirm Booking</Button>
        </form>
      </div>

      <div className="bg-white rounded-xl shadow-soft p-6">
        <h3 className="text-lg font-semibold">Summary</h3>
        <div className="mt-3 space-y-2 text-sm">
          <p><span className="text-gray-500">Event:</span> {event.title}</p>
          <p><span className="text-gray-500">Price:</span> ₹{event.price} / ticket</p>
          <p><span className="text-gray-500">Tickets:</span> {form.tickets}</p>
          <p className="font-semibold text-gray-900 mt-2">Total: ₹{total}</p>
        </div>
      </div>
    </div>
  );
}
