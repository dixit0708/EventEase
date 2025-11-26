import { Link } from "react-router-dom";
import { motion } from "framer-motion";

/**
 * EventCard:
 * - Displays image, title, price
 * - Hover lift animation
 */
export default function EventCard({ event }) {
  const image = event?.image || "/images/default-event.jpg";
  return (
    <motion.div
      whileHover={{ y: -4 }}
      className="bg-white rounded-xl shadow-soft overflow-hidden"
    >
      <img
        src={image}
        alt={event.title}
        className="h-40 w-full object-cover"
      />
      <div className="p-5">
        <h3 className="text-lg font-semibold text-gray-900">{event.title}</h3>
        <p className="text-gray-600 line-clamp-2 mt-1">{event.description}</p>
        <div className="mt-3 flex items-center justify-between">
          <span className="font-semibold text-gray-900">₹{event.price}</span>
          <Link
            to={`/events/${event._id}`}
            className="text-brand hover:underline"
          >
            Details →
          </Link>
        </div>
      </div>
    </motion.div>
  );
}
