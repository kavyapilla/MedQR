import { useState } from "react";
import { useNavigate } from "react-router-dom";
import {
  FaEnvelope,
  FaLock,
  FaEye,
  FaEyeSlash,
  FaHeartbeat,
} from "react-icons/fa";
import { motion } from "framer-motion";
import { supabase } from "../services/supabase";
import "../App.css";

function Login() {
  const navigate = useNavigate();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);

  const handleLogin = async () => {
    if (!email || !password) {
      alert("Please enter your email and password.");
      return;
    }

    const { error } = await supabase.auth.signInWithPassword({
      email,
      password,
    });

    if (error) {
      alert(error.message);
    } else {
      navigate("/dashboard");
    }
  };
    return (
    <div className="login-page">
      {/* Left Side */}
      <motion.div
        className="login-left"
        initial={{ opacity: 0, x: -60 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.7 }}
      >
        <div className="welcome-content">
          <FaHeartbeat className="heartbeat-icon" />

          <h1>Welcome to MedQR</h1>

          <p>
            Securely store, organize and access your medical reports anytime,
            anywhere.
          </p>

          <div className="feature-list">
            <div>✔ Secure Cloud Storage</div>
            <div>✔ QR Code Access</div>
            <div>✔ Fast Report Management</div>
            <div>✔ Easy Sharing with Doctors</div>
          </div>
        </div>
      </motion.div>

      {/* Right Side */}
      <motion.div
        className="login-right"
        initial={{ opacity: 0, x: 60 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.7 }}
      >
        <div className="login-card">
          <h2>Login</h2>
          <p>Sign in to continue</p>

          <div className="input-group">
            <FaEnvelope className="input-icon" />

            <input
              type="email"
              placeholder="Enter your email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
            />
          </div>

          <div className="input-group">
            <FaLock className="input-icon" />

            <input
              type={showPassword ? "text" : "password"}
              placeholder="Enter your password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
            />

            <span
              className="password-toggle"
              onClick={() => setShowPassword(!showPassword)}
            >
              {showPassword ? <FaEyeSlash /> : <FaEye />}
            </span>
          </div>

          <motion.button
            className="login-btn"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={handleLogin}
          >
            Login
          </motion.button>

          <p className="signup-text">
            Don't have an account?{" "}
            <span onClick={() => navigate("/signup")}>
              Sign Up
            </span>
          </p>
        </div>
      </motion.div>
    </div>
  );
}

export default Login;