import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import { api } from "../lib/axios";
import Button from "../components/Button";

/**
 * Login:
 * - Posts to /api/auth/login
 * - Saves token to localStorage
 */
export default function Login() {
  const navigate = useNavigate();
  const [form, setForm] = useState({ email: "", password: "" });
  const [loading, setLoading] = useState(false);

  const submit = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      const { data } = await api.post("/auth/login", form);
      localStorage.setItem("ee_token", data?.token);
      navigate("/dashboard");
    } catch {
      alert("Login failed");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-[60vh] flex items-center justify-center px-4">
      <div className="w-full max-w-md bg-white rounded-xl shadow-soft p-6">
        <h1 className="text-2xl font-bold">Welcome back</h1>
        <p className="text-gray-600">Log in to manage your bookings</p>

        <form onSubmit={submit} className="mt-4 space-y-3">
          <input
            type="email"
            placeholder="Email"
            value={form.email}
            onChange={(e) => setForm({ ...form, email: e.target.value })}
            required
            className="w-full border border-gray-300 rounded px-3 py-2"
          />
          <input
            type="password"
            placeholder="Password"
            value={form.password}
            onChange={(e) => setForm({ ...form, password: e.target.value })}
            required
            className="w-full border border-gray-300 rounded px-3 py-2"
          />
          <Button type="submit" className="w-full" disabled={loading}>
            {loading ? "Logging in..." : "Login"}
          </Button>
        </form>

        <p className="mt-4 text-sm text-gray-600">
          New here? <Link to="/signup" className="text-brand hover:underline">Create an account</Link>
        </p>
      </div>
    </div>
  );
}
