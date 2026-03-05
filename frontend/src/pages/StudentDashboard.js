import React, { useEffect, useState, useCallback } from "react";
import API from "../services/api";
import Navbar from "../components/Navbar";
import StatCard from "../components/StatCard";
import { motion } from "framer-motion";

function StudentDashboard() {
  const [jobs, setJobs] = useState([]);
  const [file, setFile] = useState(null);
  const [loading, setLoading] = useState(false);
  const [pageLoading, setPageLoading] = useState(true);
  const [user, setUser] = useState(null);
  const [appliedJobs, setAppliedJobs] = useState([]);

  // ========================================
  // 🚀 Initial load (FIXED with useCallback)
  // ========================================
  const initLoad = useCallback(async () => {
    try {
      setPageLoading(true);
      await Promise.all([
        fetchProfile(),
        fetchAllJobs(),
        fetchMyApplications(),
      ]);
    } finally {
      setPageLoading(false);
    }
  }, []);

  // ========================================
  // ✅ useEffect FIXED
  // ========================================
  useEffect(() => {
    initLoad();
  }, [initLoad]);

  // ========================================
  // 👤 Fetch profile
  // ========================================
  const fetchProfile = async () => {
    try {
      const res = await API.get("/student/profile");
      setUser(res.data);
    } catch (err) {
      console.error(err);
    }
  };

  // ========================================
  // 📋 Fetch all jobs
  // ========================================
  const fetchAllJobs = async () => {
    try {
      const res = await API.get("/jobs/all");
      setJobs(res.data.jobs || []);
    } catch (err) {
      console.error(err);
    }
  };

  // ========================================
  // 📊 Fetch my applications
  // ========================================
  const fetchMyApplications = async () => {
    try {
      const res = await API.get("/student/my-applications");

      const jobIds =
        res.data.jobIds ||
        (res.data.applications || []).map((a) => a.job?._id);

      setAppliedJobs(jobIds);
    } catch (err) {
      console.error(err);
    }
  };

  // ========================================
  // 📄 File select
  // ========================================
  const handleFileChange = (e) => {
    setFile(e.target.files[0]);
  };

  // ========================================
  // 📤 Upload resume
  // ========================================
  const handleUpload = async () => {
    if (!file) {
      alert("Please select a resume");
      return;
    }

    try {
      setLoading(true);

      const formData = new FormData();
      formData.append("resume", file);

      await API.post("/student/upload-resume", formData);

      alert("Resume uploaded successfully");
      fetchProfile();
    } catch (err) {
      alert(err.response?.data?.message || "Upload failed");
    } finally {
      setLoading(false);
    }
  };

  // ========================================
  // 🧠 Eligibility checker
  // ========================================
  const isEligible = (job) => {
    if (!user) return false;

    if (user.cgpa < job.minCGPA) return false;

    if (
      job.eligibleBranches?.length > 0 &&
      !job.eligibleBranches.includes(user.branch)
    ) {
      return false;
    }

    const skillMatch = job.requiredSkills.some((skill) =>
      (user.skills || []).includes(skill)
    );

    return skillMatch;
  };

  // ========================================
  // 🚀 Apply job
  // ========================================
  const handleApply = async (jobId) => {
    try {
      await API.post("/jobs/apply", { jobId });
      setAppliedJobs((prev) => [...prev, jobId]);
      alert("Applied successfully");
    } catch (err) {
      alert(err.response?.data?.message || "Apply failed");
    }
  };

  // ========================================
  // ⏳ Page loader
  // ========================================
  if (pageLoading) {
    return (
      <div className="container">
        <div className="spinner"></div>
      </div>
    );
  }

  return (
    <div className="container">
      <Navbar title="🎓 PlaceSmart Student Portal" />

      {/* 📊 Stats */}
      <div className="stats-grid">
        <StatCard title="Total Jobs" value={jobs.length} />
        <StatCard title="Applied Jobs" value={appliedJobs.length} />
        <StatCard title="Your Skills" value={(user?.skills || []).length} />
      </div>

      {/* 👤 Profile */}
      {user && (
        <div className="glass-card">
          <h3>👤 My Profile</h3>
          <p><b>Name:</b> {user.name}</p>
          <p><b>Email:</b> {user.email}</p>
          <p><b>Branch:</b> {user.branch}</p>
          <p><b>CGPA:</b> {user.cgpa}</p>
          <p>
            <b>Resume:</b>{" "}
            {user.resumeUrl ? "Uploaded ✅" : "Not uploaded ❌"}
          </p>
        </div>
      )}

      {/* 📄 Resume Upload */}
      <div className="glass-card">
        <h3>📄 Upload Resume</h3>

        <input
          type="file"
          accept=".pdf,.doc,.docx"
          onChange={handleFileChange}
        />
        <br /><br />

        <button
          className="btn-primary"
          onClick={handleUpload}
          disabled={loading}
        >
          {loading ? "Uploading..." : "Upload Resume"}
        </button>
      </div>

      {/* 💼 Jobs */}
      <h3 style={{ color: "white" }}>Available Jobs</h3>

      {jobs.length === 0 ? (
        <p style={{ color: "white" }}>No jobs available</p>
      ) : (
        jobs.map((job) => {
          const eligible = isEligible(job);
          const applied = appliedJobs.includes(job._id);

          return (
            <motion.div
              key={job._id}
              className="glass-card"
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4 }}
            >
              <h3>{job.companyName}</h3>
              <p><b>Role:</b> {job.role}</p>
              <p><b>Min CGPA:</b> {job.minCGPA}</p>
              <p><b>Skills:</b> {job.requiredSkills.join(", ")}</p>

              {!eligible ? (
                <button className="btn-disabled" disabled>
                  Not Eligible ❌
                </button>
              ) : applied ? (
                <button className="btn-success" disabled>
                  Applied ✅
                </button>
              ) : (
                <button
                  className="btn-primary"
                  onClick={() => handleApply(job._id)}
                >
                  Apply
                </button>
              )}
            </motion.div>
          );
        })
      )}
    </div>
  );
}

export default StudentDashboard;