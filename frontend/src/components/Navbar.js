import React from "react";
import { useNavigate } from "react-router-dom";
import { FaUserGraduate, FaSignOutAlt } from "react-icons/fa";

function Navbar({ title }) {
  const navigate = useNavigate();

  const handleLogout = () => {
    localStorage.removeItem("token");
    navigate("/");
  };

  return (
    <div className="glass-card" style={styles.nav}>
      <div style={styles.left}>
        <FaUserGraduate size={22} />
        <h2 style={{ marginLeft: 10 }}>{title}</h2>
      </div>

      <button className="btn btn-danger" onClick={handleLogout}>
        <FaSignOutAlt /> Logout
      </button>
    </div>
  );
}

const styles = {
  nav: {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: "30px",
  },
  left: {
    display: "flex",
    alignItems: "center",
  },
};

export default Navbar;