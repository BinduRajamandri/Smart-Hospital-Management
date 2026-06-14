import { motion } from "framer-motion";
import { useNavigate } from "react-router-dom";
import { User, Stethoscope, Shield } from "lucide-react";

export default function HomePage() {
  const navigate = useNavigate();

  const portals = [
    { title: "Patient Portal", desc: "Book appointments and manage your health records.", icon: <User className="portal-icon" />, path: "/login?role=patient" },
    { title: "Doctor Portal", desc: "Manage appointments and patient records.", icon: <Stethoscope className="portal-icon" />, path: "/login?role=doctor" },
    { title: "Admin Portal", desc: "System management and oversight.", icon: <Shield className="portal-icon" />, path: "/login?role=admin" },
  ];

  return (
    <div className="home-container">
      <div className="home-grid">
        {/* Left Content */}
        <motion.div
          className="home-content"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          <div className="badge">
            <span className="badge-dot"></span>
            Smart Healthcare Platform
          </div>

          <h1 className="home-title">
            Get Better Care For <br />
            <span className="gradient-text">
              Your Health
            </span>
          </h1>

          <p className="home-description">
            Book appointments, chat with doctors, and keep prescriptions and lab records — all in one secure place.
          </p>

          <div className="home-buttons">
            <button
              onClick={() => navigate("/login?role=patient")}
              className="primary-button"
            >
              Get Started
            </button>
            <button
              onClick={() => navigate("/patient/find-doctors")}
              className="secondary-button"
            >
              Find Doctors
            </button>
          </div>

          <div className="portals-grid">
            {portals.map((p) => (
              <button
                key={p.title}
                onClick={() => navigate(p.path)}
                className="portal-button"
              >
                <span className="portal-icon-wrapper">
                  {p.icon}
                </span>
                <div className="portal-content">
                  <div className="portal-title">
                    {p.title}
                  </div>
                  <div className="portal-description">
                    {p.desc}
                  </div>
                </div>
              </button>
            ))}
          </div>
        </motion.div>

        {/* Right Image */}
        <motion.div
          className="home-image-section"
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.9 }}
        >
          <div className="image-glow-teal"></div>
          <div className="image-glow-indigo"></div>
          <div className="image-container">
            <img
              alt="Healthcare"
              src="https://images.unsplash.com/photo-1584982751601-97dcc096659c?q=80&w=1600&auto=format&fit=crop"
              className="home-image"
            />
          </div>
        </motion.div>
      </div>
    </div>
  );
}