// Job Controller - handles business logic for jobs
const jobRepository = require("../repository/JobRepository");

class JobController {
  // Create job
  async createJob(req, res) {
    try {
      const {
        title,
        description,
        start_date,
        predicted_duration,
        end_date,
        notes,
        status,
      } = req.body;
      const created_by = req.session.user.id; // Get user ID from session

      // Validation
      if (!title || !description || !start_date || !predicted_duration) {
        return res.status(400).json({ error: "Missing required fields" });
      }

      const jobId = await jobRepository.createJob({
        title,
        description,
        start_date,
        predicted_duration,
        end_date,
        notes,
        created_by,
        status: status || "pending",
      });

      res.status(201).json({
        message: "Job created successfully",
        jobId,
      });
    } catch (error) {
      console.error("Create job error:", error);
      res.status(500).json({ error: "Internal server error" });
    }
  }

  // Get job by ID
  async getJobById(req, res) {
    try {
      const { id } = req.params;
      const job = await jobRepository.getJobById(id);

      if (!job) {
        return res.status(404).json({ error: "Job not found" });
      }

      res.json(job);
    } catch (error) {
      console.error("Get job error:", error);
      res.status(500).json({ error: "Internal server error" });
    }
  }

  // Get all jobs
  async getAllJobs(req, res) {
    try {
      const jobs = await jobRepository.getAllJobs();
      res.json(jobs);
    } catch (error) {
      console.error("Get all jobs error:", error);
      res.status(500).json({ error: "Internal server error" });
    }
  }

  // Update job
  async updateJob(req, res) {
    try {
      const { id } = req.params;
      const {
        title,
        description,
        start_date,
        predicted_duration,
        end_date,
        notes,
        status,
      } = req.body;

      // Validation
      if (!title || !description || !start_date || !predicted_duration) {
        return res.status(400).json({ error: "Missing required fields" });
      }

      const job = await jobRepository.getJobById(id);
      if (!job) {
        return res.status(404).json({ error: "Job not found" });
      }

      const updatedJob = await jobRepository.updateJob(id, {
        title,
        description,
        start_date,
        predicted_duration,
        end_date,
        notes,
        status,
      });

      res.json({
        message: "Job updated successfully",
        job: updatedJob,
      });
    } catch (error) {
      console.error("Update job error:", error);
      res.status(500).json({ error: "Internal server error" });
    }
  }

  // Delete job
  async deleteJob(req, res) {
    try {
      const { id } = req.params;

      const job = await jobRepository.getJobById(id);
      if (!job) {
        return res.status(404).json({ error: "Job not found" });
      }

      const deleted = await jobRepository.deleteJob(id);

      if (deleted) {
        res.json({ message: "Job deleted successfully" });
      } else {
        res.status(500).json({ error: "Failed to delete job" });
      }
    } catch (error) {
      console.error("Delete job error:", error);
      res.status(500).json({ error: "Internal server error" });
    }
  }
}

module.exports = new JobController();
