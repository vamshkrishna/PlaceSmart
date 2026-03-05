const axios = require("axios");
const path = require("path");
const User = require("../models/User");
const Application = require("../models/Application"); // 🔥 IMPORTANT

// ========================================
// 📄 Upload Resume + AI Skill Extraction
// ========================================
exports.uploadResume = async (req, res) => {
  try {
    // ✅ Check file
    if (!req.file) {
      return res.status(400).json({ message: "No file uploaded" });
    }

    // ✅ Build local file path
    const filePath = path.join(__dirname, "..", req.file.path);

    let skills = [];

    try {
      // 🔥 Call AI service
      const aiResponse = await axios.post(
        "http://127.0.0.1:8000/extract-skills",
        { filePath }
      );

      skills = aiResponse.data.skills || [];
    } catch (aiErr) {
      console.warn("AI service failed, continuing without skills");
    }

    // 🔥 Save to database
    await User.findByIdAndUpdate(req.user.id, {
      resumeUrl: req.file.path,
      skills: skills,
    });

    // ✅ Response
    res.json({
      message: "Resume uploaded and skills extracted",
      filePath: req.file.path,
      skills: skills,
    });
  } catch (error) {
    console.error("UPLOAD ERROR:", error.message);

    res.status(500).json({
      message: "Resume upload failed",
      error: error.message,
    });
  }
};

// ========================================
// 👤 Get Student Profile
// ========================================
exports.getProfile = async (req, res) => {
  try {
    const user = await User.findById(req.user.id).select(
      "name email branch cgpa skills resumeUrl role"
    );

    if (!user) {
      return res.status(404).json({ message: "User not found" });
    }

    res.json(user);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// ========================================
// 📊 Get My Applications (🔥 NEW)
// ========================================
exports.getMyApplications = async (req, res) => {
  try {
    const studentId = req.user.id;

    const applications = await Application.find({
      student: studentId,
    })
      .populate({
        path: "job",
        select: "companyName role minCGPA requiredSkills",
      })
      .sort({ createdAt: -1 });

    res.json({
      count: applications.length,
      applications,
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};