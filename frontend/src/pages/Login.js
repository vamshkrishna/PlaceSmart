import React, { useState } from "react";
import API from "../services/api";
import { useNavigate } from "react-router-dom";

function Login() {
  const navigate = useNavigate();

  const [form, setForm] = useState({
    email: "",
    password: "",
  });

  const [roleView, setRoleView] = useState("student"); // UI only

  const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      const res = await API.post("/auth/login", form);

      localStorage.setItem("token", res.data.token);

      // 🔥 redirect based on REAL role from backend
      if (res.data.user.role === "admin") {
        navigate("/admin");
      } else {
        navigate("/student");
      }
    } catch (err) {
      alert(err.response?.data?.message || "Login failed");
    }
  };

  // ========================================
  // 🚀 Google Login (placeholder)
  // ========================================
  const handleGoogleLogin = () => {
    window.location.href = "http://localhost:5000/api/auth/google";
  };

  return (
    <div className="container">
      <div className="glass-card" style={{ maxWidth: "420px", margin: "auto" }}>
        <h2 style={{ textAlign: "center" }}>🔐 PlaceSmart Login</h2>

        {/* 🎭 Role Toggle (UI only) */}
        <div style={{ display: "flex", gap: "10px", marginBottom: "20px" }}>
          <button
            className={roleView === "student" ? "btn-primary" : "btn-disabled"}
            onClick={() => setRoleView("student")}
          >
            Student
          </button>

          <button
            className={roleView === "admin" ? "btn-primary" : "btn-disabled"}
            onClick={() => setRoleView("admin")}
          >
            Admin
          </button>
        </div>

        <form onSubmit={handleSubmit}>
          <input
            name="email"
            placeholder="Email"
            value={form.email}
            onChange={handleChange}
            style={{ width: "100%", padding: "10px", marginBottom: "10px" }}
          />

          <input
            name="password"
            type="password"
            placeholder="Password"
            value={form.password}
            onChange={handleChange}
            style={{ width: "100%", padding: "10px", marginBottom: "15px" }}
          />

          <button type="submit" className="btn-primary" style={{ width: "100%" }}>
            Login
          </button>
        </form>

        {/* Divider */}
        <div style={{ textAlign: "center", margin: "20px 0" }}>
          <b>OR</b>
        </div>

        {/* 🔥 Google Login */}
        <button
          onClick={handleGoogleLogin}
          className="btn-success"
          style={{ width: "100%" }}
        >
          🔵 Sign in with Google
        </button>
      </div>
    </div>
  );
}

export default Login;