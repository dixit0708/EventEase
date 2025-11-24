import { Link, NavLink } from "react-router-dom";

export default function Navbar() {
  return (
    <nav className="bg-brand text-white shadow-soft sticky top-0 z-50">
      <div className="max-w-6xl mx-auto px-4">
        <div className="flex items-center justify-between h-14">
          <Link to="/" className="flex items-center gap-2">
            <span className="text-2xl">🎉</span>
            <span className="font-bold text-lg">EventEase</span>
          </Link>

          <div className="flex items-center gap-6">
            <NavLink
              to="/"
              className={({ isActive }) =>
                `hover:text-blue-100 ${isActive ? "underline underline-offset-4" : ""}`
              }
            >
              Home
            </NavLink>
            <a
              href="https://react.dev"
              target="_blank"
              rel="noreferrer"
              className="hidden sm:inline hover:text-blue-100"
            >
              Docs
            </a>
            <button className="bg-white text-brand px-3 py-1 rounded hover:bg-blue-50 transition">
              Login
            </button>
          </div>
        </div>
      </div>
    </nav>
  );
}
