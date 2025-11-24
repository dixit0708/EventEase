import { Link } from "react-router-dom";

export default function EventCard({ event }) {
  return (
    <div className="bg-white rounded-xl shadow-md overflow-hidden transform transition hover:scale-105 hover:shadow-lg">
      {/* Event Image */}
      <img
        src={event.image || "/images/default-event.jpg"} // fallback image
        alt={event.title}
        className="h-40 w-full object-cover"
      />

      <div className="p-5">
        <h3 className="text-lg font-semibold text-gray-900">{event.title}</h3>
        <p className="text-gray-600 line-clamp-2 mt-1">{event.description}</p>
        <p className="mt-2 font-medium text-gray-800">₹{event.price}</p>

        <Link
          to={`/events/${event._id}`}
          className="mt-4 block bg-blue-600 text-white py-2 rounded hover:bg-blue-700 transition text-center"
        >
          View Details
        </Link>
      </div>
    </div>
  );
}
