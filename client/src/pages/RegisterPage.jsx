import { useState } from "react";
import { useNavigate, useLocation, Link } from "react-router-dom";
import { motion } from "framer-motion";
import { User, Mail, Lock, Calendar, MapPin, Heart, ArrowLeft, CheckCircle } from "lucide-react";
import axios from "axios";

export default function RegisterPage() {
  const navigate = useNavigate();
  const location = useLocation();
  const role = new URLSearchParams(location.search).get("role") || "patient";

  const [form, setForm] = useState({
    name: "",
    email: "",
    password: "",
    age: "",
    location: "",
    specialization: "",
    experience: "",
  });
  const [error, setError] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [success, setSuccess] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsLoading(true);
    setError("");

    try {
      if (role === "doctor" && !form.specialization.trim()) {
        setIsLoading(false);
        setError("Specialization is required for doctor registration");
        return;
      }
      const payload = { ...form, role };
      const res = await axios.post("http://localhost:5000/api/auth/register", payload);
      if (res.data?.verificationRequired) {
        navigate(`/verify-otp?email=${encodeURIComponent(form.email)}`);
        return;
      }
      setSuccess(true);
      setTimeout(() => {
        navigate(`/login?role=${role}`);
      }, 2000);
    } catch (err) {
      setError(err.response?.data?.message || "Registration failed");
    } finally {
      setIsLoading(false);
    }
  };

  const getRoleColor = () => {
    switch (role) {
      case "patient": return "from-green-400 to-emerald-600";
      case "doctor": return "from-blue-400 to-sky-600";
      case "admin": return "from-purple-400 to-indigo-600";
      default: return "from-pink-400 via-red-400 to-yellow-400";
    }
  };

  const getRoleIcon = () => {
    switch (role) {
      case "patient": return <Heart className="role-icon-svg" />;
      case "doctor": return "🩺";
      case "admin": return "👨‍💼";
      default: return "👤";
    }
  };

  const fields = [
    { name: "name", label: "Full Name", icon: User, type: "text" },
    { name: "email", label: "Email Address", icon: Mail, type: "email" },
    { name: "password", label: "Password", icon: Lock, type: "password" },
    { name: "age", label: "Age", icon: Calendar, type: "number" },
    { name: "location", label: "Location", icon: MapPin, type: "text" },
  ];

  if (success) {
    return (
      <div className="success-container">
        <motion.div
          className="success-card"
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.5 }}
        >
          <CheckCircle className="success-icon" />
          <h2 className="success-title">Registration Successful!</h2>
          <p className="success-message">Redirecting to login page...</p>
        </motion.div>
      </div>
    );
  }

  return (
    <div className="register-container">
      <motion.div
        className="register-card"
        initial={{ opacity: 0, y: 50, scale: 0.9 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        transition={{ duration: 0.6, type: "spring", stiffness: 100 }}
      >
        {/* Header */}
        <motion.div
          className="register-header"
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
        >
          <div className={`role-icon ${getRoleColor().replace(/ /g, '-')}`}>
            {getRoleIcon()}
          </div>
          <h2 className="role-title">
            {role} Registration
          </h2>
          <p className="role-subtitle">Join our healthcare community today.</p>
        </motion.div>

        {error && (
          <motion.div
            className="error-message"
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
          >
            {error}
          </motion.div>
        )}

        <motion.form
          onSubmit={handleSubmit}
          className="register-form"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.3 }}
        >
          {fields.map((field, index) => (
            <motion.div
              key={field.name}
              className="form-group"
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.4 + index * 0.1 }}
            >
              <label className="form-label">
                {field.label}
              </label>
              <div className="input-container">
                <field.icon className="input-icon" />
                <input
                  type={field.type}
                  required
                  className="form-input"
                  placeholder={`Enter your ${field.label.toLowerCase()}`}
                  value={form[field.name]}
                  onChange={(e) => setForm({ ...form, [field.name]: e.target.value })}
                />
              </div>
            </motion.div>
          ))}

          {role === "doctor" && (
            <>
              <motion.div
                className="form-group"
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.4 + fields.length * 0.1 }}
              >
                <label className="form-label">Specialization</label>
                <div className="input-container">
                  <span className="input-icon">🩺</span>
                  <input
                    type="text"
                    required={role === "doctor"}
                    className="form-input"
                    placeholder="e.g., Cardiology, Orthopedics, Dermatology"
                    value={form.specialization}
                    onChange={(e) => setForm({ ...form, specialization: e.target.value })}
                  />
                </div>
              </motion.div>

              <motion.div
                className="form-group"
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.5 + fields.length * 0.1 }}
              >
                <label className="form-label">Experience (years)</label>
                <div className="input-container">
                  <span className="input-icon">⏳</span>
                  <input
                    type="number"
                    min="0"
                    className="form-input"
                    placeholder="e.g., 5"
                    value={form.experience}
                    onChange={(e) => setForm({ ...form, experience: e.target.value })}
                  />
                </div>
              </motion.div>
            </>
          )}

          <motion.button
            type="submit"
            disabled={isLoading}
            className={`submit-button ${getRoleColor().replace(/ /g, '-')}`}
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.9 }}
          >
            {isLoading ? (
              <div className="loading-spinner">
                <div className="spinner"></div>
                Creating Account...
              </div>
            ) : (
              "Create Account"
            )}
          </motion.button>
        </motion.form>

        <motion.div
          className="register-footer"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1 }}
        >
          <p className="footer-text">
            Already have an account?{" "}
            <Link
              to={`/login?role=${role}`}
              className="footer-link"
            >
              Sign In
            </Link>
          </p>

          <button
            onClick={() => navigate("/")}
            className="back-button"
          >
            <ArrowLeft className="back-icon" />
            Back to Home
          </button>
        </motion.div>
      </motion.div>
    </div>
  );
}