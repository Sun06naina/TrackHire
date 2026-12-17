
const mongoose = require("mongoose");

const applicationSchema = new mongoose.Schema(
  {
    company: {
      type: String,
      required: [true, "Company name is required"],
      trim: true
    },

    role: {
      type: String,
      required: [true, "Job role is required"],
      trim: true
    },

    location: {
      type: String,
      default: "Not specified",
      trim: true
    },

    package: {
      type: Number,
      min: [0, "Package cannot be negative"],
      default: 0
    },

    status: {
      type: String,
      enum: ["Applied", "Interview", "Selected", "Rejected"],
      default: "Applied"
    },

    appliedDate: {
      type: Date,
      default: Date.now
    },

    jobLink: {
      type: String,
      trim: true,
      default: ""
    },

    notes: {
      type: String,
      trim: true,
      default: ""
    }
  },
  {
    timestamps: true
  }
);

const Application = mongoose.model("Application", applicationSchema);

module.exports = Application;
