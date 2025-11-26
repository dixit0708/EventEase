import { useEffect, useState } from "react";
import { api } from "../lib/axios";
import EventCard from "../components/EventCard";
import SkeletonCard from "../components/SkeletonCard";

/**
 * Events:
 * - Lists events from backend
 * - Search & category filter placeholders
 */
export default function Events() {
  const [events, setEvents] = useState([]);
  const [loading, setLoading] = useState(true);
  const [q, setQ] = useState("");

  useEffect(() => {
    let mounted = true;
    api.get("/events")
      .then(res => mounted && setEvents(res.data || []))
      .finally(() => mounted && setLoading(false));
    return () => { mounted = false; };
  }, []);

  const filtered = events.filter(e =>
    e.title?.toLowerCase().includes(q.toLowerCase()) ||
    e.description?.toLowerCase().includes(q.toLowerCase())
  );

  return (
    <div className="max-w-7xl mx-auto px-4 py-10">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
        <h1 className="text-2xl font-bold text-gray-900">Events</h1>
        <input
          value={q}
          onChange={(e) => setQ(e.target.value)}
          placeholder="Search events..."
          className="w-full sm:w-72 border border-gray-300 rounded px-3 py-2"
        />
      </div>

      <div className="mt-6 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {loading
          ? Array.from({ length: 6 }).map((_, i) => <SkeletonCard key={i} />)
          : filtered.map(ev => <EventCard key={ev._id} event={ev} />)}
      </div>
    </div>
  );
}
