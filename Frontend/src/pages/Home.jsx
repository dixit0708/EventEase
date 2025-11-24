import { useEffect, useState } from "react";
import { api } from "../lib/axios";
import EventCard from "../components/EventCard";
import SkeletonCard from "../components/SkeletonCard";

export default function Home() {
  const [events, setEvents] = useState([]);
  const [loading, setLoading] = useState(true);
  const [err, setErr] = useState("");

  useEffect(() => {
    let mounted = true;
    setLoading(true);

    api.get("/events")
      .then((res) => {
        if (mounted) setEvents(res.data || []);
      })
      .catch((e) => setErr(e?.response?.data?.message || "Failed to load events"))
      .finally(() => mounted && setLoading(false));

    return () => { mounted = false; };
  }, []);

  return (
    <div className="max-w-6xl mx-auto px-4 py-6">
      <div className="flex items-center justify-between">
        <h2 className="text-2xl font-bold text-gray-900">Upcoming Events</h2>
        <div className="flex gap-2">
          <button className="px-3 py-2 border rounded hover:bg-gray-50">Filters</button>
          <button className="px-3 py-2 border rounded hover:bg-gray-50">Sort</button>
        </div>
      </div>

      {err && (
        <div className="mt-4 p-3 bg-red-50 border border-red-200 text-red-700 rounded">
          {err}
        </div>
      )}

      <div className="mt-6 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {loading
          ? Array.from({ length: 6 }).map((_, i) => <SkeletonCard key={i} />)
          : events.length > 0
            ? events.map((ev) => <EventCard key={ev._id} event={ev} />)
            : (
              <div className="col-span-full text-center text-gray-600">
                No events found. Check back later!
              </div>
            )}
      </div>
    </div>
  );
}
