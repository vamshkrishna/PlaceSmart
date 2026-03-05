const express = require("express");
const router = express.Router();
const protect = require("../middleware/authMiddleware");
const upload = require("../middleware/uploadMiddleware");

const {
  uploadResume,
  getProfile,
  getMyApplications, // ✅ NEW
} = require("../controllers/studentController");

// ========================================
// 📄 Resume upload
// ========================================
router.post(
  "/upload-resume",
  protect,
  upload.single("resume"),
  uploadResume
);

// ========================================
// 👤 Get student profile
// ========================================
router.get("/profile", protect, getProfile);

// ========================================
// 📊 Get my applications (🔥 NEW)
// ========================================
router.get("/my-applications", protect, getMyApplications);

module.exports = router;