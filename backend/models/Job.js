const mongoose = require("mongoose");

const jobSchema = new mongoose.Schema({
  companyName: {
    type: String,
    required: true,
    trim: true
  },

  role: {
    type: String,
    required: true,
    trim: true
  },

  requiredSkills: {
    type: [String],
    default: []
  },

  minCGPA: {
    type: Number,
    default: 0
  },

  eligibleBranches: {
    type: [String],
    default: []
  },

  createdBy: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "User"
  },

  createdAt: {
    type: Date,
    default: Date.now
  }
});

module.exports = mongoose.model("Job", jobSchema);