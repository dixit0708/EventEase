import { Link } from "react-router-dom";
import Button from "../components/Button";

/**
 * Home:
 * - Hero with background image and call-to-action
 * - Place images in /public/images (e.g., concert-bg.jpg)
 */
export default function Home() {
  return (
    <div>
      <section
        className="relative h-[52vh] bg-cover bg-center flex items-center justify-center"
        style={{ backgroundImage: "url('/images/concert-bg.jpg')" }}
      >
        <div className="absolute inset-0 bg-black/50" />
        <div className="relative text-center max-w-2xl px-4">
          <h1 className="text-4xl md:text-5xl font-extrabold text-white">
            Discover & Book Amazing Events
          </h1>
          <p className="mt-3 text-blue-100">
            Music festivals, tech conferences, food fairs — find it all in one place.
          </p>
          <div className="mt-6 flex justify-center gap-3">
            <Link to="/events">
              <Button variant="primary">Browse Events</Button>
            </Link>
            <Link to="/signup">
              <Button variant="secondary">Join Now</Button>
            </Link>
          </div>
        </div>
      </section>

      <section className="max-w-7xl mx-auto px-4 py-10">
        <h2 className="text-2xl font-bold text-gray-900">Why EventEase?</h2>
        <ul className="mt-4 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          <li className="bg-white rounded-xl shadow-soft p-5">
            <h3 className="font-semibold">Fast Booking</h3>
            <p className="text-gray-600 mt-1">Reserve tickets in seconds with a clean flow.</p>
          </li>
          <li className="bg-white rounded-xl shadow-soft p-5">
            <h3 className="font-semibold">Curated Listings</h3>
            <p className="text-gray-600 mt-1">Handpicked events across categories and cities.</p>
          </li>
          <li className="bg-white rounded-xl shadow-soft p-5">
            <h3 className="font-semibold">Modern UI</h3>
            <p className="text-gray-600 mt-1">Tailwind + Framer Motion for delightful interactions.</p>
          </li>
        </ul>
      </section>
    </div>
  );
}
