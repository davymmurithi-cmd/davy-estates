import { useState } from "react";
import { Eye, EyeOff, Lock, Mail } from "lucide-react";
import { useNavigate } from "react-router-dom";

function AdminLogin() {
  const navigate = useNavigate();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  async function handleLogin() {
    setError("");

    if (!email || !password) {
      setError("Please fill in all fields");
      return;
    }

    setLoading(true);

    // Temporary fake login until backend auth
    setTimeout(() => {
      setLoading(false);
      navigate("/admin/dashboard");
    }, 1200);
  }

  function handleForgotPassword() {
    if (!email) {
      setError("Enter your email first to reset password");
      return;
    }

    alert(`Password reset link will be sent to ${email}`);
  }

  return (
    <div className="min-h-screen bg-[#050505] text-white relative flex items-center justify-center overflow-hidden px-6">
      {/* Luxury Background Glow */}
      <div className="absolute top-10 left-20 w-80 h-80 bg-yellow-500/10 blur-[150px] rounded-full"></div>
      <div className="absolute bottom-10 right-20 w-80 h-80 bg-yellow-700/10 blur-[150px] rounded-full"></div>

      {/* Login Card */}
      <div className="relative z-10 w-full max-w-md">
        <div className="bg-white/5 backdrop-blur-2xl border border-white/10 rounded-[32px] shadow-2xl p-10">
          {/* Branding */}
          <div className="text-center mb-8">
            <p className="uppercase tracking-[0.4em] text-yellow-500 text-sm mb-3">
              Secure Access
            </p>

            <h1 className="text-4xl font-bold">
              DAVY <span className="text-yellow-500">ADMIN</span>
            </h1>

            <p className="text-gray-400 mt-3">
              Sign in to manage your luxury estate platform
            </p>
          </div>

          {/* Error Message */}
          {error && (
            <div className="mb-5 bg-red-500/10 border border-red-500/20 rounded-2xl p-4 text-red-400 text-sm">
              {error}
            </div>
          )}

          {/* Email */}
          <div className="relative mb-5">
            <Mail
              size={18}
              className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-500"
            />

            <input
              type="email"
              placeholder="Email Address"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full pl-12 pr-4 py-4 rounded-2xl bg-black/40 border border-white/10 focus:border-yellow-500 outline-none transition"
            />
          </div>

          {/* Password */}
          <div className="relative mb-3">
            <Lock
              size={18}
              className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-500"
            />

            <input
              type={showPassword ? "text" : "password"}
              placeholder="Password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="w-full pl-12 pr-12 py-4 rounded-2xl bg-black/40 border border-white/10 focus:border-yellow-500 outline-none transition"
            />

            <button
              type="button"
              onClick={() => setShowPassword(!showPassword)}
              className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-400"
            >
              {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
            </button>
          </div>

          {/* Forgot Password */}
          <div className="flex justify-end mb-6">
            <button
              onClick={handleForgotPassword}
              className="text-sm text-yellow-500 hover:underline"
            >
              Forgot Password?
            </button>
          </div>

          {/* Login Button */}
          <button
            onClick={handleLogin}
            disabled={loading}
            className="w-full py-4 rounded-2xl bg-gradient-to-r from-yellow-600 to-yellow-400 text-black font-bold text-lg hover:scale-[1.02] transition disabled:opacity-50"
          >
            {loading ? "Signing in..." : "Login"}
          </button>

          {/* Footer */}
          <p className="text-center text-gray-500 text-sm mt-6">
            Protected Admin Access • DAVY ESTATES
          </p>
        </div>
      </div>
    </div>
  );
}

export default AdminLogin;