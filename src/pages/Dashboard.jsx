import { useNavigate } from "react-router-dom";
import { supabase } from "../services/supabase";
import { motion } from "framer-motion";
import {
  FaUpload,
  FaFolderOpen,
  FaQrcode,
  FaUserCircle,
  FaSignOutAlt,
} from "react-icons/fa";

function Dashboard() {
  const navigate = useNavigate();

  const handleLogout = async () => {
    await supabase.auth.signOut();
    navigate("/");
  };

  const cards = [
    {
      title: "Upload Report",
      description: "Securely upload your medical reports.",
      icon: <FaUpload size={40} />,
      path: "/upload",
    },
    {
      title: "My Reports",
      description: "View your uploaded images and PDF reports.",
      icon: <FaFolderOpen size={40} />,
      path: "/myreports",
    },
    {
      title: "Generate QR",
      description: "Generate a QR code to access your reports.",
      icon: <FaQrcode size={40} />,
      path: "/generateqr",
    },
    {
      title: "Profile",
      description: "Manage your personal information.",
      icon: <FaUserCircle size={40} />,
      path: "/profile",
    },
  ];

  return (
    <div className="dashboard-page">

      <motion.div
        className="welcome-card"
        initial={{ opacity: 0, y: -40 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
      >
        <h1>🏥 MedQR</h1>
        <h2>Welcome Back 👋</h2>
        <p>
          Your medical records are safe, organized, and always accessible.
        </p>
      </motion.div>

      <div className="dashboard-grid">
        {cards.map((card, index) => (
          <motion.div
            key={index}
            className="dashboard-card"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.15 }}
            whileHover={{
              scale: 1.05,
              y: -8,
            }}
            whileTap={{
              scale: 0.97,
            }}
            onClick={() => navigate(card.path)}
          >
            <div className="dashboard-icon">
              {card.icon}
            </div>

            <h2>{card.title}</h2>

            <p>{card.description}</p>
          </motion.div>
        ))}
      </div>

      <motion.button
        className="logout-btn"
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.95 }}
        onClick={handleLogout}
      >
        <FaSignOutAlt /> Logout
      </motion.button>

    </div>
  );
}

export default Dashboard;