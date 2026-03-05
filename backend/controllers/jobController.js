const Job = require("../models/Job");
const User = require("../models/User");
const Application = require("../models/Application");

// ========================================
// 🏢 Create Job (Admin)
// ========================================
exports.createJob = async (req, res) => {
  try {
    const {
      companyName,
      role,
      requiredSkills,
      minCGPA,
      eligibleBranches,
    } = req.body;

    const job = await Job.create({
      companyName,
      role,
      requiredSkills,
      minCGPA,
      eligibleBranches,
      createdBy: req.user.id,
    });

    res.status(201).json({
      message: "Job created successfully",
      job,
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// ========================================
// 📋 Get ALL Jobs (⭐ NEW — IMPORTANT)
// ========================================
exports.getAllJobs = async (req, res) => {
  try {
    const jobs = await Job.find().sort({ createdAt: -1 });

    res.json({
      count: jobs.length,
      jobs,
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// ========================================
// 🎯 Get Eligible Jobs (legacy support)
// ========================================
exports.getEligibleJobs = async (req, res) => {
  try {
    const userId = req.user.id;

    const student = await User.findById(userId);
    if (!student) {
      return res.status(404).json({ message: "Student not found" });
    }

    const jobs = await Job.find();

    const studentSkills = student.skills || [];

    const eligibleJobs = jobs.filter((job) => {
      if (student.cgpa < job.minCGPA) return false;

      if (
        job.eligibleBranches?.length > 0 &&
        !job.eligibleBranches.includes(student.branch)
      ) {
        return false;
      }

      const skillMatch = job.requiredSkills.some((skill) =>
        studentSkills.includes(skill)
      );

      return skillMatch;
    });

    res.json({
      count: eligibleJobs.length,
      jobs: eligibleJobs,
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// ========================================
// 🚀 Apply for Job (Student)
// ========================================
exports.applyJob = async (req, res) => {
  try {
    const studentId = req.user.id;
    const { jobId } = req.body;

    if (!jobId) {
      return res.status(400).json({ message: "Job ID is required" });
    }

    // 🔒 prevent duplicate
    const existing = await Application.findOne({
      student: studentId,
      job: jobId,
    });

    if (existing) {
      return res.status(400).json({ message: "Already applied to this job" });
    }

    const application = await Application.create({
      student: studentId,
      job: jobId,
    });

    res.json({
      message: "Applied successfully",
      application,
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// ========================================
// 📌 Get Applied Jobs for Student (⭐ NEW)
// ========================================
exports.getMyApplications = async (req, res) => {
  try {
    const studentId = req.user.id;

    const applications = await Application.find({ student: studentId });

    const appliedJobIds = applications.map((app) => app.job.toString());

    res.json({
      appliedJobs: appliedJobIds,
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// ========================================
// 🏢 Admin — View Applicants (🔥 PRO)
// ========================================
exports.getApplicants = async (req, res) => {
  try {
    // 🔒 Admin only
    if (req.user.role !== "admin") {
      return res.status(403).json({ message: "Admin access required" });
    }

    const applications = await Application.find()
      .populate({
        path: "student",
        select: "name email branch cgpa",
      })
      .populate({
        path: "job",
        select: "companyName role",
      })
      .sort({ createdAt: -1 });

    // 📊 analytics
    const totalApplications = applications.length;

    const companyStats = {};
    applications.forEach((app) => {
      const company = app.job?.companyName || "Unknown";
      companyStats[company] = (companyStats[company] || 0) + 1;
    });

    res.json({
      totalApplications,
      companyStats,
      applications,
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};