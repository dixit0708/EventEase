import { Link, NavLink } from "react-router-dom";

/**
 * Navbar:
 * - Sticky top bar
 * - Active link highlighting
 */
export default function Navbar() {
  const linkClass = ({ isActive }) =>
    `px-2 py-1 rounded hover:bg-blue-700 ${isActive ? "bg-blue-700" : ""}`;

  return (
    <nav className="bg-brand text-white shadow-soft sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 h-16 flex items-center justify-between">
        <Link to="/" className="flex items-center gap-2 font-bold text-lg">
          <span className="text-2xl">🎉</span> EventEase
        </Link>
        <div className="flex gap-2">
          <NavLink to="/" className={linkClass}>Home</NavLink>
          <NavLink to="/events" className={linkClass}>Events</NavLink>
          <NavLink to="/dashboard" className={linkClass}>Dashboard</NavLink>
          <NavLink to="/login" className={linkClass}>Login</NavLink>
        </div>
      </div>
    </nav>
  );
}
