import { useNavigate } from "react-router-dom";

export default function ForgotPassword() {

  return (
    <>
        <form className="space-y-5">
          <h2 className="text-xl font-semibold text-slate-200">Forgot Password</h2>
          <p className="text-xs text-slate-400">Enter your email to receive a 6-digit verification code.</p>
          <div>
            <label className="block text-xs font-semibold text-slate-400 uppercase tracking-wider mb-2">Email Address</label>
            <input type="email" required className="w-full bg-slate-900/50 border border-white/10 rounded-xl px-4 py-3 text-slate-200 focus:outline-none focus:border-indigo-500 transition" placeholder="you@example.com" />
          </div>
          <button type="submit" className="w-full bg-indigo-600 hover:bg-indigo-500 text-white font-medium py-3 rounded-xl transition">Send OTP Code</button>
          <button type="button" className="w-full text-sm text-slate-400 hover:text-slate-200 text-center block mt-2">Back to Login</button>
        </form>


        <form className="space-y-5">
          <h2 className="text-xl font-semibold text-slate-200">Verify OTP</h2>
          <p className="text-xs text-slate-400">We've sent a code to your email. Enter it below.</p>
          <div>
            <label className="block text-xs font-semibold text-slate-400 uppercase tracking-wider mb-2">Secure OTP Code</label>
            <input type="text" maxLength="6" required className="w-full bg-slate-900/50 border border-white/10 rounded-xl px-4 py-3 text-center tracking-widest text-xl font-bold text-indigo-400 focus:outline-none focus:border-indigo-500 transition" placeholder="000000" />
          </div>
          <button type="submit" className="w-full bg-indigo-600 hover:bg-indigo-500 text-white font-medium py-3 rounded-xl transition">Verify & Proceed</button>
        </form>
  
        <form className="space-y-5">
          <h2 className="text-xl font-semibold text-slate-200">Reset Password</h2>
          <div>
            <label className="block text-xs font-semibold text-slate-400 uppercase tracking-wider mb-2">New Password</label>
            <input type="password" required className="w-full bg-slate-900/50 border border-white/10 rounded-xl px-4 py-3 text-slate-200 focus:outline-none focus:border-indigo-500 transition" placeholder="••••••••" />
          </div>
          <div>
            <label className="block text-xs font-semibold text-slate-400 uppercase tracking-wider mb-2">Confirm New Password</label>
            <input type="password" required className="w-full bg-slate-900/50 border border-white/10 rounded-xl px-4 py-3 text-slate-200 focus:outline-none focus:border-indigo-500 transition" placeholder="••••••••" />
          </div>
          <button type="submit" className="w-full bg-emerald-600 hover:bg-emerald-500 text-white font-medium py-3 rounded-xl transition">Update Password</button>
        </form>
    </>
  );
}