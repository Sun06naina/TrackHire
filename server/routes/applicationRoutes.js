
const express = require("express");
const router = express.Router();

const {
  createApplication,
  getApplications,
  getApplicationById,
  updateApplication,
  deleteApplication
} = require("../controllers/applicationController");

// Create an application
router.post("/", createApplication);

// Get all applications
router.get("/", getApplications);

// Get one application
router.get("/:id", getApplicationById);

// Update an application
router.put("/:id", updateApplication);

// Delete an application
router.delete("/:id", deleteApplication);

module.exports = router;
