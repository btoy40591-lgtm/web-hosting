import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';

export default function Login() {
  const [showPassword, setShowPassword] = useState(false);

  const navigate = useNavigate();

  return (
    <form className="space-y-5">
      <h2 className="text-xl font-semibold text-slate-200">
        Welcome Back
      </h2>

      <div>
        <label className="block text-xs font-semibold text-slate-400 uppercase tracking-wider mb-2">
          Email Address
        </label>
        <input
          type="email"
          required
          className="w-full bg-slate-900/50 border border-white/10 rounded-xl px-4 py-3 text-slate-200 focus:outline-none focus:border-indigo-500 transition"
          placeholder="you@example.com"
        />
      </div>

      <div>
        <div className="flex justify-between items-center mb-2">
          <label className="block text-xs font-semibold text-slate-400 uppercase tracking-wider">
            Password
          </label>

          <button
            type="button"
            onClick={() => setShowPassword(!showPassword)}
            className="text-xs text-indigo-400 hover:underline"
          >
            {showPassword ? 'Hide' : 'Show'}
          </button>
        </div>

        <input
          type={showPassword ? 'text' : 'password'}
          required
          className="w-full bg-slate-900/50 border border-white/10 rounded-xl px-4 py-3 text-slate-200 focus:outline-none focus:border-indigo-500 transition"
          placeholder="••••••••"
        />
      </div>

      <button
        type="submit"
        className="w-full bg-indigo-600 hover:bg-indigo-500 text-white font-medium py-3 rounded-xl transition shadow-lg shadow-indigo-600/20"
      >
        Sign In
      </button>

<div className="text-sm text-center text-slate-400 mt-4 space-y-2">
  <p>
    Don't have an account?{" "}
    <button
      type="button"
      onClick={() => navigate('/register')}
      className="text-indigo-400 hover:underline font-medium"
    >
      Register
    </button>
  </p>

  <p>
    <button
      type="button"
      onClick={()=> navigate("/forgot-password")}
      className="text-indigo-400 hover:underline font-medium"
    >
      Forgot your password?
    </button>
  </p>
</div>
      
    </form>
  );
}