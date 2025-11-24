import { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { api } from "../lib/axios";

export default function EventDetails() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [event, setEvent] = useState(null);
  const [loading, setLoading] = useState(true);
  const [err, setErr] = useState("");

  useEffect(() => {
    let mounted = true;
    setLoading(true);

    api.get(`/events/${id}`)
      .then((res) => mounted && setEvent(res.data))
      .catch((e) => setErr(e?.response?.data?.message || "Failed to load event"))
      .finally(() => mounted && setLoading(false));

    return () => { mounted = false; };
  }, [id]);

  if (loading) {
    return (
      <div className="max-w-4xl mx-auto px-4 py-10">
        <div className="h-64 bg-gray-200 animate-pulse rounded" />
        <div className="mt-6 space-y-3">
          <div className="h-6 bg-gray-200 rounded w-1/2 animate-pulse" />
          <div className="h-4 bg-gray-200 rounded w-3/4 animate-pulse" />
        </div>
      </div>
    );
  }

  if (err || !event) {
    return (
      <div className="max-w-4xl mx-auto px-4 py-10">
        <div className="p-4 bg-red-50 border border-red-200 text-red-700 rounded">
          {err || "Event not found"}
        </div>
        <button
          onClick={() => navigate(-1)}
          className="mt-4 px-4 py-2 border rounded hover:bg-gray-50"
        >
          Go Back
        </button>
      </div>
    );
  }

  return (
    <div className="max-w-4xl mx-auto px-4 py-8">
      <div className="bg-white shadow-soft rounded-xl overflow-hidden">
        <div className="h-40 bg-gradient-to-r from-indigo-500 to-purple-600" />
        <div className="p-6">
          <h1 className="text-2xl font-bold text-gray-900">{event.title}</h1>
          <p className="mt-2 text-gray-700">{event.description}</p>

          <div className="mt-4 grid grid-cols-2 sm:grid-cols-3 gap-4 text-sm">
            <div className="p-3 bg-gray-50 rounded">
              <span className="block text-gray-500">Price</span>
              <span className="font-semibold">₹{event.price ?? 0}</span>
            </div>
            <div className="p-3 bg-gray-50 rounded">
              <span className="block text-gray-500">Location</span>
              <span className="font-semibold">{event.location ?? "TBA"}</span>
            </div>
            <div className="p-3 bg-gray-50 rounded">
              <span className="block text-gray-500">Date</span>
              <span className="font-semibold">
                {event.date ? new Date(event.date).toLocaleString() : "TBA"}
              </span>
            </div>
          </div>

          <div className="mt-6 flex gap-3">
            <button className="flex-1 bg-brand text-white py-2 rounded hover:bg-brand-dark transition">
              Book Now
            </button>
            <button
              onClick={() => navigate(-1)}
              className="px-4 py-2 border rounded hover:bg-gray-50"
            >
              Back
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
