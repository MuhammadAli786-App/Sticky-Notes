import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";

export default function Login() {
  const [form, setForm] = useState({ email: "", password: "" });
  const [errors, setErrors] = useState({});
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const validate = (values) => {
    const errs = {};
    if (!values.email.trim()) errs.email = "Email is required";
    else if (!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(values.email))
      errs.email = "Invalid email format";
    if (!values.password) errs.password = "Password is required";
    return errs;
  };

  const handleChange = (e) => {
    setForm((s) => ({ ...s, [e.target.name]: e.target.value }));
    setErrors((prev) => ({ ...prev, [e.target.name]: undefined }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const validation = validate(form);
    setErrors(validation);
    if (Object.keys(validation).length) return;

    try {
      setLoading(true);
const res = await fetch("http://localhost:5000/api/users/login", {
  method: "POST",
  headers: { "Content-Type": "application/json" },
  body: JSON.stringify({
    email: form.email,
    password: form.password,
  }),
});



      const data = await res.json();
      alert(data.message);

      if (data.status && data.token) {
        localStorage.setItem("token", data.token);
        navigate("/dashboard"); // ✅ redirect to your private route
      }
    } catch (err) {
      console.error(err);
      alert("Login failed — check console for details.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-b from-slate-50 via-white to-slate-50 p-6">
      <div className="max-w-md w-full bg-white shadow-lg rounded-2xl p-8">
        <header className="mb-6 text-center">
          <h1 className="text-2xl font-semibold text-slate-800">
            Welcome back 👋
          </h1>
          <p className="text-sm text-slate-500 mt-1">
            Login to continue your journey
          </p>
        </header>

        <form onSubmit={handleSubmit} noValidate>
          <div className="space-y-4">
            {/* Email */}
            <label className="block">
              <span className="text-sm text-slate-700">Email address</span>
              <input
                name="email"
                type="email"
                value={form.email}
                onChange={handleChange}
                className={`mt-1 block w-full rounded-lg border px-3 py-2 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-indigo-300 ${
                  errors.email ? "border-rose-400" : "border-slate-200"
                }`}
                placeholder="you@example.com"
                aria-invalid={!!errors.email}
              />
              {errors.email && (
                <p className="mt-1 text-xs text-rose-600">{errors.email}</p>
              )}
            </label>

            {/* Password */}
            <label className="block">
              <div className="flex items-center justify-between">
                <span className="text-sm text-slate-700">Password</span>
                
              </div>

              <div className="relative mt-1">
                <input
                  name="password"
                  type={showPassword ? "text" : "password"}
                  value={form.password}
                  onChange={handleChange}
                  className={`block w-full rounded-lg border px-3 py-2 placeholder-slate-400 pr-12 focus:outline-none focus:ring-2 focus:ring-indigo-300 ${
                    errors.password ? "border-rose-400" : "border-slate-200"
                  }`}
                  placeholder="Enter your password"
                  aria-invalid={!!errors.password}
                />
                <button
                  type="button"
                  onClick={() => setShowPassword((s) => !s)}
                  className="absolute inset-y-0 right-2 flex items-center px-2 text-sm text-slate-600"
                >
                  {showPassword ? "Hide" : "Show"}
                </button>
              </div>

              {errors.password && (
                <p className="mt-1 text-xs text-rose-600">{errors.password}</p>
              )}
            </label>

            {/* Button */}
            <button
              type="submit"
              disabled={loading}
              className="cursor-pointer w-full mt-2 inline-flex items-center justify-center rounded-2xl bg-indigo-600 hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-indigo-300 text-white px-4 py-2 font-medium shadow-sm disabled:opacity-60"
            >
              {loading ? "Logging in…" : "Login"}
            </button>

            {/* Signup link */}
            <div className="pt-4 text-center text-sm text-slate-600">
              Don’t have an account?{" "}
              <Link to="/" className="text-indigo-600 underline">
                Create one
              </Link>
            </div>
          </div>
        </form>

        <footer className="mt-6 text-xs text-center text-slate-400">
          By logging in you agree to our{" "}
          <Link className="underline text-slate-500 hover:text-slate-700">
            Terms
          </Link>{" "}
          and{" "}
          <Link className="underline text-slate-500 hover:text-slate-700">
            Privacy Policy
          </Link>
          .
        </footer>
      </div>
    </div>
  );
}
