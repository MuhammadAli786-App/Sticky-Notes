import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";

export default function Signup() {
  const [form, setForm] = useState({
    name: "",
    email: "",
    password: "",
    age: "",
  });
  const [errors, setErrors] = useState({});
  const [showPassword, setShowPassword] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const navigate = useNavigate();

  // validation
  const validate = (values) => {
    const errs = {};
    if (!values.name.trim()) errs.name = "Full name is required";
    if (!values.email.trim()) errs.email = "Email is required";
    else if (!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(values.email))
      errs.email = "Invalid email address";
    if (!values.password) errs.password = "Password is required";
    else if (values.password.length < 8)
      errs.password = "Password must be at least 8 characters";
    if (!values.age) errs.age = "Age is required";
    else if (isNaN(values.age) || values.age < 10)
      errs.age = "Enter a valid age (10+)";
    return errs;
  };

  // password strength meter
  const passwordStrength = (pwd) => {
    let score = 0;
    if (!pwd) return { score, label: "Empty" };
    if (pwd.length >= 8) score++;
    if (/[A-Z]/.test(pwd)) score++;
    if (/[0-9]/.test(pwd)) score++;
    if (/[^A-Za-z0-9]/.test(pwd)) score++;
    const labels = ["Very weak", "Weak", "Okay", "Good", "Strong"];
    return { score, label: labels[score] };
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
      setSubmitting(true);

      // 🔹 API call to backend
      const res = await fetch("http://localhost:5000/api/users/signup", {
  method: "POST",
  headers: { "Content-Type": "application/json" },
  body: JSON.stringify(form),
});


      const data = await res.json();
      alert(data.message);

      if (data.status) {
        navigate("/login");
      }
    } catch (err) {
      console.error(err);
      alert("Signup failed. Please check console for details.");
    } finally {
      setSubmitting(false);
    }
  };

  const { score, label } = passwordStrength(form.password);

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-b from-slate-50 via-white to-slate-50 p-6">
      <div className="max-w-md w-full bg-white shadow-lg rounded-2xl p-8">
        <header className="mb-6 text-center">
          <h1 className="text-2xl font-semibold text-slate-800">
            Create your account
          </h1>
          <p className="text-sm text-slate-500 mt-1">Join us — secure</p>
        </header>

        <form onSubmit={handleSubmit} noValidate>
          <div className="space-y-4">
            {/* Name */}
            <label className="block">
              <span className="text-sm text-slate-700">Full name</span>
              <input
                name="name"
                value={form.name}
                onChange={handleChange}
                className={`mt-1 block w-full rounded-lg border px-3 py-2 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-indigo-300 ${
                  errors.name ? "border-rose-400" : "border-slate-200"
                }`}
                placeholder="John Doe"
                aria-invalid={!!errors.name}
              />
              {errors.name && (
                <p className="mt-1 text-xs text-rose-600">{errors.name}</p>
              )}
            </label>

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
                <span className="text-xs text-slate-500">
                  {form.password ? label : "Minimum 8 characters"}
                </span>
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
                  placeholder="Create a password"
                  aria-invalid={!!errors.password}
                />
                <button
                  type="button"
                  onClick={() => setShowPassword((s) => !s)}
                  className="absolute cursor-pointer inset-y-0 right-2 flex items-center px-2 text-sm text-slate-600"
                >
                  {showPassword ? "Hide" : "Show"}
                </button>
              </div>

              {errors.password && (
                <p className="mt-1 text-xs text-rose-600">{errors.password}</p>
              )}

              <div className="mt-3">
                <div className="h-2 w-full rounded bg-slate-100 overflow-hidden">
                  <div
                    style={{ width: `${(score / 4) * 100}%` }}
                    className="h-full transition-width duration-200 bg-indigo-400"
                  />
                </div>
                <p className="mt-1 text-xs text-slate-500">
                  Strength:{" "}
                  <span className="font-medium text-slate-700">{label}</span>
                </p>
              </div>
            </label>

            {/* Age */}
            <label className="block">
              <span className="text-sm text-slate-700">Age</span>
              <input
                name="age"
                type="number"
                value={form.age}
                onChange={handleChange}
                className={`mt-1 block w-full rounded-lg border px-3 py-2 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-indigo-300 ${
                  errors.age ? "border-rose-400" : "border-slate-200"
                }`}
                placeholder="Enter your age"
                aria-invalid={!!errors.age}
              />
              {errors.age && (
                <p className="mt-1 text-xs text-rose-600">{errors.age}</p>
              )}
            </label>

            {/* Button */}
            <button
              type="submit"
              disabled={submitting}
              className="cursor-pointer w-full mt-2 inline-flex items-center justify-center rounded-2xl bg-indigo-600 hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-indigo-300 text-white px-4 py-2 font-medium shadow-sm disabled:opacity-60"
            >
              {submitting ? "Creating account…" : "Create account"}
            </button>

            {/* Login link */}
            <div className="pt-4 text-center text-sm text-slate-600">
              Already have an account?{" "}
              <Link to="/login" className="text-indigo-600 underline">
                Login
              </Link>
            </div>
          </div>
        </form>

        {/* Footer */}
        <footer className="mt-6 text-xs text-center text-slate-400">
          By creating an account you agree to our{" "}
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
