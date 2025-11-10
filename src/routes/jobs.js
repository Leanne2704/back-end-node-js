// Job Routes
const express = require("express");
const jobController = require("../controller/JobController");
const { requireAuth, requireRole } = require("../middleware/auth");

const router = express.Router();

// Create job (authenticated users)
router.post("/", requireAuth, jobController.createJob);

// Get all jobs (authenticated users)
router.get("/", requireAuth, jobController.getAllJobs);

// Get job by ID (authenticated users)
router.get("/:id", requireAuth, jobController.getJobById);

// Update job (admin/manager only)
router.put("/:id", requireRole(["admin", "manager"]), jobController.updateJob);

// Delete job (admin only)
router.delete("/:id", requireRole(["admin"]), jobController.deleteJob);

module.exports = router;
