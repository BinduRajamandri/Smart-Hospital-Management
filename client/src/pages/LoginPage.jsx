import { useState, useContext } from "react";
import { useNavigate, useLocation, Link } from "react-router-dom";
import { Eye, EyeOff, Mail, Lock, ArrowLeft } from "lucide-react";
import { motion } from "framer-motion";
import api from "../api/api";
import { AuthContext } from "../context/AuthContext";

export default function LoginPage() {
  const navigate = useNavigate();
  const location = useLocation();
  const role = new URLSearchParams(location.search).get("role") || "patient";

  const getRoleColor = () => {
    switch (role) {
      case "patient": return "from-emerald-500 to-teal-500";
      case "doctor": return "from-blue-500 to-indigo-500";
      case "admin": return "from-pink-500 to-rose-500";
      default: return "from-gray-500 to-gray-600";
    }
  };

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [show, setShow] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const { login } = useContext(AuthContext);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!email || !password) {
      setError("Please fill in all fields.");
      return;
    }
    setLoading(true);
    setError("");

    try {
      const response = await api.post("/auth/login", { email, password, role });
      const { token, user } = response.data;

      if (user.role !== role) {
        setError(`You are not registered as a ${role}.`);
        setLoading(false);
        return;
      }

      login({ token, user });
      navigate(`/${user.role}-dashboard`);
    } catch (err) {
      const data = err.response?.data;
      setError(data?.message || "Login failed. Please check credentials.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-6xl w-full flex rounded-2xl overflow-hidden shadow-2xl bg-white">
        {/* Left Section - Image */}
        <motion.div
          className="hidden lg:block w-1/2 relative"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.8 }}
        >
          <img
            src="https://images.unsplash.com/photo-1584467735871-5f0f6f06f06e?q=80&w=1600&auto=format&fit=crop"
            alt="Healthcare"
            className="absolute inset-0 w-full h-full object-cover"
          />
          <div className={`absolute inset-0 bg-gradient-to-br ${getRoleColor()} opacity-80`}></div>
        </motion.div>

        {/* Right Section - Form */}
        <motion.div
          className="w-full lg:w-1/2 py-12 px-8 sm:px-12 bg-white"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          <div className="text-center mb-10">
            <h1 className={`text-4xl font-bold bg-gradient-to-r ${getRoleColor()} bg-clip-text text-transparent capitalize`}>
              {role} Login
            </h1>
            <p className="mt-3 text-gray-600">
              Sign in to access your dashboard and manage your records
            </p>
          </div>

          {error && (
            <div className="mb-6 p-4 rounded-lg bg-red-50 border border-red-200 text-red-600">
              {error}
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-6">
            {/* Email Input */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Email Address
              </label>
              <div className="relative">
                <Mail className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" size={20} />
                <input
                  type="email"
                  placeholder="Enter your email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent"
                />
              </div>
            </div>

            {/* Password Input */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Password
              </label>
              <div className="relative">
                <Lock className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" size={20} />
                <input
                  type={show ? "text" : "password"}
                  placeholder="Enter your password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="w-full pl-10 pr-12 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent"
                />
                <button
                  type="button"
                  onClick={() => setShow(!show)}
                  className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-400 hover:text-gray-600"
                >
                  {show ? <EyeOff size={20} /> : <Eye size={20} />}
                </button>
              </div>
            </div>

            {/* Submit Button */}
            <button
              type="submit"
              disabled={loading}
              className={`w-full py-3 px-4 rounded-lg bg-gradient-to-r ${getRoleColor()} text-white font-medium hover:opacity-90 transition-opacity disabled:opacity-50 disabled:cursor-not-allowed`}
            >
              {loading ? "Signing in..." : "Sign In"}
            </button>
          </form>

          <div className="mt-8 space-y-4">
            <p className="text-center text-gray-600">
              Don't have an account?{" "}
              <Link
                to={`/register?role=${role}`}
                className={`font-medium bg-gradient-to-r ${getRoleColor()} bg-clip-text text-transparent hover:opacity-80`}
              >
                Create Account
              </Link>
            </p>
            <button
              onClick={() => navigate("/")}
              className="w-full flex items-center justify-center gap-2 py-2 px-4 rounded-lg border border-gray-200 text-gray-600 hover:bg-gray-50 transition-colors"
            >
              <ArrowLeft size={16} /> Back to Home
            </button>
          </div>
        </motion.div>
      </div>
    </div>
  );
}