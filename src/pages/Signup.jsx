import { useState } from "react";
import { useNavigate } from "react-router-dom";
import {
  FaUser,
  FaEnvelope,
  FaLock,
  FaEye,
  FaEyeSlash,
  FaHeartbeat,
} from "react-icons/fa";
import { motion } from "framer-motion";
import { supabase } from "../services/supabase";
import "../App.css";

function Signup() {
  const navigate = useNavigate();

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const [showPassword, setShowPassword] = useState(false);

  const handleSignup = async () => {
    if (!name || !email || !password) {
      alert("Please fill all fields.");
      return;
    }

    const { data, error } = await supabase.auth.signUp({
      email,
      password,
      options: {
        data: {
          full_name: name,
        },
      },
    });

    if (error) {
      alert(error.message);
      return;
    }

    // Optional: Save user profile in users table
    if (data.user) {
      await supabase.from("users").upsert({
        id: data.user.id,
        full_name: name,
        email: email,
      });
    }

    alert("Signup Successful! Please login.");
    navigate("/");
  };
    return (
    <div className="login-page">
      {/* Left Panel */}
      <motion.div
        className="login-left"
        initial={{ opacity: 0, x: -60 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.7 }}
      >
        <div className="welcome-content">
          <FaHeartbeat className="heartbeat-icon" />

          <h1>Join MedQR</h1>

          <p>
            Create your account and securely store all your medical reports in
            one place for easy access anytime.
          </p>

          <div className="feature-list">
            <div>✔ Secure User Authentication</div>
            <div>✔ Unlimited Report Storage</div>
            <div>✔ QR Code Based Access</div>
            <div>✔ Fast & Easy Report Management</div>
          </div>
        </div>
      </motion.div>

      {/* Right Panel */}
      <motion.div
        className="login-right"
        initial={{ opacity: 0, x: 60 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.7 }}
      >
        <div className="login-card">
          <h2>Create Account</h2>
          <p>Sign up to start using MedQR</p>

          <div className="input-group">
            <FaUser className="input-icon" />
            <input
              type="text"
              placeholder="Full Name"
              value={name}
              onChange={(e) => setName(e.target.value)}
            />
          </div>

          <div className="input-group">
            <FaEnvelope className="input-icon" />
            <input
              type="email"
              placeholder="Email Address"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
            />
          </div>

          <div className="input-group">
            <FaLock className="input-icon" />
            <input
              type={showPassword ? "text" : "password"}
              placeholder="Password"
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
            onClick={handleSignup}
          >
            Create Account
          </motion.button>

          <p className="signup-text">
            Already have an account?{" "}
            <span onClick={() => navigate("/")}>
              Login
            </span>
          </p>
        </div>
      </motion.div>
    </div>
  );
}

export default Signup;