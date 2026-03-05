const express = require("express");
const router = express.Router();
const protect = require("../middleware/authMiddleware");

const {
  createJob,
  getEligibleJobs,
  applyJob,
  getApplicants,
  getAllJobs,          // ⭐ NEW
  getMyApplications,   // ⭐ NEW
} = require("../controllers/jobController");

// ========================================
// 🏢 Admin creates job
// ========================================
router.post("/create", protect, createJob);

// ========================================
// 📋 Student — get ALL jobs (⭐ IMPORTANT)
// ========================================
router.get("/all", protect, getAllJobs);

// ========================================
// 🎯 Student — get eligible jobs (legacy)
// ========================================
router.get("/eligible", protect, getEligibleJobs);

// ========================================
// 🚀 Student applies for job
// ========================================
router.post("/apply", protect, applyJob);

// ========================================
// 📌 Student — get applied jobs (⭐ IMPORTANT)
// ========================================
router.get("/my-applications", protect, getMyApplications);

// ========================================
// 🏢 Admin views applicants
// ========================================
router.get("/applicants", protect, getApplicants);

module.exports = router;