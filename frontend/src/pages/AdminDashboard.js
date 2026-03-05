import React, { useEffect, useState } from "react";
import API from "../services/api";
import { useNavigate } from "react-router-dom";

// 📊 CHART IMPORTS (NEW)
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
} from "recharts";

function AdminDashboard() {
  const navigate = useNavigate();

  const [form, setForm] = useState({
    companyName: "",
    role: "",
    requiredSkills: "",
    minCGPA: "",
    eligibleBranches: "",
  });

  const [message, setMessage] = useState("");
  const [error, setError] = useState("");
  const [applications, setApplications] = useState([]);
  const [totalApplications, setTotalApplications] = useState(0);
  const [companyStats, setCompanyStats] = useState({});
  const [loadingApps, setLoadingApps] = useState(false);

  useEffect(() => {
    fetchApplicants();
  }, []);

  // ========================================
  // 🔐 Logout
  // ========================================
  const handleLogout = () => {
    localStorage.removeItem("token");
    navigate("/");
  };

  // ========================================
  // 🏢 Handle form change
  // ========================================
  const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value,
    });
  };

  // ========================================
  // 🏢 Create Job
  // ========================================
  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      setMessage("");
      setError("");

      const payload = {
        ...form,
        requiredSkills: form.requiredSkills
          .split(",")
          .map((s) => s.trim())
          .filter(Boolean),
        eligibleBranches: form.eligibleBranches
          .split(",")
          .map((b) => b.trim())
          .filter(Boolean),
        minCGPA: Number(form.minCGPA),
      };

      await API.post("/jobs/create", payload);

      setMessage("✅ Job created successfully");

      setForm({
        companyName: "",
        role: "",
        requiredSkills: "",
        minCGPA: "",
        eligibleBranches: "",
      });

      // refresh analytics
      fetchApplicants();
    } catch (err) {
      setError(err.response?.data?.message || "Job creation failed");
    }
  };

  // ========================================
  // 🎯 Fetch Applicants (UPDATED)
  // ========================================
  const fetchApplicants = async () => {
    try {
      setLoadingApps(true);

      const res = await API.get("/jobs/applicants");

      setApplications(res.data.applications || []);
      setTotalApplications(res.data.totalApplications || 0);
      setCompanyStats(res.data.companyStats || {});
    } catch (err) {
      console.error("Failed to load applicants");
    } finally {
      setLoadingApps(false);
    }
  };

  return (
    <div className="container">
      {/* 🔐 Logout */}
      <button
        onClick={handleLogout}
        className="btn-primary"
        style={{ float: "right", marginBottom: "20px" }}
      >
        Logout
      </button>

      <h2 style={{ color: "white" }}>Admin Dashboard</h2>

      {/* ======================================== */}
      {/* 🏢 CREATE JOB */}
      {/* ======================================== */}

      <div className="glass-card">
        <h3>Create Job</h3>

        <form onSubmit={handleSubmit}>
          <input
            name="companyName"
            placeholder="Company Name"
            value={form.companyName}
            onChange={handleChange}
          />
          <br />

          <input
            name="role"
            placeholder="Role"
            value={form.role}
            onChange={handleChange}
          />
          <br />

          <input
            name="requiredSkills"
            placeholder="Skills (comma separated)"
            value={form.requiredSkills}
            onChange={handleChange}
          />
          <br />

          <input
            name="minCGPA"
            placeholder="Min CGPA"
            value={form.minCGPA}
            onChange={handleChange}
          />
          <br />

          <input
            name="eligibleBranches"
            placeholder="Branches (comma separated)"
            value={form.eligibleBranches}
            onChange={handleChange}
          />
          <br />

          <button className="btn-primary" type="submit">
            Create Job
          </button>
        </form>

        {message && (
          <p style={{ color: "lightgreen", marginTop: "10px" }}>
            {message}
          </p>
        )}
        {error && (
          <p style={{ color: "salmon", marginTop: "10px" }}>{error}</p>
        )}
      </div>

      {/* ======================================== */}
      {/* 📊 ANALYTICS CHART (BIG BOOST) */}
      {/* ======================================== */}

      <h3 style={{ color: "white" }}>📊 Applications Analytics</h3>
      <p style={{ color: "white" }}>
        <b>Total Applications:</b> {totalApplications}
      </p>

      <div className="glass-card" style={{ height: 300 }}>
        <ResponsiveContainer width="100%" height="100%">
          <BarChart
            data={Object.entries(companyStats || {}).map(
              ([name, value]) => ({
                name,
                value,
              })
            )}
          >
            <XAxis dataKey="name" />
            <YAxis />
            <Tooltip />
            <Bar dataKey="value" />
          </BarChart>
        </ResponsiveContainer>
      </div>

      {/* ======================================== */}
      {/* 🎯 APPLICATIONS LIST */}
      {/* ======================================== */}

      <h3 style={{ color: "white" }}>Student Applications</h3>

      {loadingApps ? (
        <div className="spinner"></div>
      ) : applications.length === 0 ? (
        <p style={{ color: "white" }}>No applications yet</p>
      ) : (
        applications.map((app) => (
          <div key={app._id} className="glass-card">
            <h4>{app.job?.companyName || "Unknown Company"}</h4>
            <p><b>Role:</b> {app.job?.role}</p>
            <p><b>Student:</b> {app.student?.name || "N/A"}</p>
            <p><b>Email:</b> {app.student?.email}</p>
            <p><b>Branch:</b> {app.student?.branch}</p>
            <p><b>CGPA:</b> {app.student?.cgpa}</p>
            <p><b>Status:</b> {app.status}</p>
          </div>
        ))
      )}
    </div>
  );
}

export default AdminDashboard;