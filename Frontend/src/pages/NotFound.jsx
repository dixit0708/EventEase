import { Link } from "react-router-dom";

export default function NotFound() {
  return (
    <div className="min-h-[60vh] flex items-center justify-center">
      <div className="text-center">
        <h1 className="text-3xl font-bold">404 — Page Not Found</h1>
        <p className="mt-2 text-gray-600">
          The page you’re looking for doesn’t exist.
        </p>
        <Link
          to="/"
          className="mt-4 inline-block bg-brand text-white px-4 py-2 rounded hover:bg-brand-dark"
        >
          Go Home
        </Link>
      </div>
    </div>
  );
}
