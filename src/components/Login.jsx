// src/components/Login.jsx
import React, { useState } from "react";
import { User, Mail, Lock, LogIn } from "lucide-react";

export default function Login() {
  const [form, setForm] = useState({
    name: "",
    email: "",
    password: "",
  });

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log("Form submitted:", form);
    alert(`Welcome, ${form.name}!`);
  };

  return (
    <div className="flex justify-center items-center min-h-screen bg-gray-100">
      <div className="bg-white p-8 rounded-lg shadow-lg w-full max-w-md">
        <h2 className="text-2xl font-bold text-center text-blue-700 mb-6">
          Login
        </h2>
        <form onSubmit={handleSubmit} className="space-y-4">
          {/* Name */}
          <div className="flex items-center gap-2 border px-3 py-2 rounded focus-within:ring focus-within:ring-blue-300">
            <User size={18} className="text-gray-400" />
            <input
              type="text"
              name="name"
              value={form.name}
              onChange={handleChange}
              placeholder="Name"
              required
              className="w-full outline-none"
            />
          </div>

          {/* Email */}
          <div className="flex items-center gap-2 border px-3 py-2 rounded focus-within:ring focus-within:ring-blue-300">
            <Mail size={18} className="text-gray-400" />
            <input
              type="email"
              name="email"
              value={form.email}
              onChange={handleChange}
              placeholder="Email"
              required
              className="w-full outline-none"
            />
          </div>

          {/* Password */}
          <div className="flex items-center gap-2 border px-3 py-2 rounded focus-within:ring focus-within:ring-blue-300">
            <Lock size={18} className="text-gray-400" />
            <input
              type="password"
              name="password"
              value={form.password}
              onChange={handleChange}
              placeholder="Password"
              required
              className="w-full outline-none"
            />
          </div>

          {/* Submit Button */}
          <button
            type="submit"
            className="w-full flex items-center justify-center gap-2 bg-blue-600 text-white py-2 rounded hover:bg-blue-700"
          >
            <LogIn size={18} /> Login
          </button>
        </form>
      </div>
    </div>
  );
}
