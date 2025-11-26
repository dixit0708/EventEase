import { useEffect, useState } from "react";
import { useParams, Link, useNavigate } from "react-router-dom";
import { api } from "../lib/axios";
import Button from "../components/Button";
import Modal from "../components/Modal";

/**
 * EventDetails:
 * - Shows single event
 * - Booking modal shortcut + full booking page link
 */
export default function EventDetails() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [event, setEvent] = useState(null);
  const [open, setOpen] = useState(false);
  const [form, setForm] = useState({ name: "", email: "", tickets: 1 });

  useEffect(() => {
    api.get(`/events/${id}`)
      .then(res => setEvent(res.data))
      .catch(() => setEvent(null));
  }, [id]);

  const submitQuickBooking = async (e) => {
    e.preventDefault();
    try {
      await api.post("/bookings", { ...form, eventId: id });
      setOpen(false);
      setForm({ name: "", email: "", tickets: 1 });
      navigate(`/dashboard`);
    } catch {
      // Handle error UI (toast/snackbar can be added)
      alert("Booking failed. Try again.");
    }
  };

  if (!event) {
    return (
      <div className="max-w-4xl mx-auto px-4 py-10">
        <p className="text-red-600">Event not found</p>
      </div>
    );
  }

  const image = event?.image || "/images/default-event.jpg";

  return (
    <div className="max-w-4xl mx-auto px-4 py-8">
      <img src={image} alt={event.title} className="w-full h-64 object-cover rounded-xl" />
      <h1 className="text-3xl font-bold mt-4">{event.title}</h1>
      <p className="mt-2 text-gray-700">{event.description}</p>

      <div className="mt-4 grid gap-4 sm:grid-cols-3">
        <div className="p-3 bg-white rounded shadow-soft">
          <span className="block text-gray-500">Price</span>
          <span className="font-semibold">₹{event.price}</span>
        </div>
        <div className="p-3 bg-white rounded shadow-soft">
          <span className="block text-gray-500">Location</span>
          <span className="font-semibold">{event.location ?? "TBA"}</span>
        </div>
        <div className="p-3 bg-white rounded shadow-soft">
          <span className="block text-gray-500">Date</span>
          <span className="font-semibold">
            {event.date ? new Date(event.date).toLocaleString() : "TBA"}
          </span>
        </div>
      </div>

      <div className="mt-6 flex gap-3">
        <Button onClick={() => setOpen(true)}>Quick Book</Button>
        <Link to={`/book/${id}`}>
          <Button variant="secondary">Open Booking Form</Button>
        </Link>
      </div>

      <Modal open={open} onClose={() => setOpen(false)} title="Quick Booking">
        <form onSubmit={submitQuickBooking} className="space-y-3">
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
          <Button type="submit" className="w-full">Confirm</Button>
        </form>
      </Modal>
    </div>
  );
}
