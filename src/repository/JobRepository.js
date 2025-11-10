// Job Repository - handles all database operations for jobs
const db = require("../config/database");

class JobRepository {
  // Create job
  async createJob(jobData) {
    const {
      title,
      description,
      start_date,
      predicted_duration,
      end_date,
      notes,
      created_by,
      status,
    } = jobData;

    const [result] = await db.execute(
      "INSERT INTO jobs (title, description, start_date, predicted_duration, end_date, notes, created_by, status) VALUES (?, ?, ?, ?, ?, ?, ?, ?)",
      [
        title,
        description,
        start_date,
        predicted_duration,
        end_date,
        notes,
        created_by,
        status,
      ]
    );

    return result.insertId;
  }

  // Get job by ID
  async getJobById(id) {
    const [jobs] = await db.execute("SELECT * FROM jobs WHERE id = ?", [id]);
    return jobs[0] || null;
  }

  // Get all jobs
  async getAllJobs() {
    const [jobs] = await db.execute(
      "SELECT * FROM jobs ORDER BY start_date DESC"
    );
    return jobs;
  }

  // Update job
  async updateJob(id, jobData) {
    const {
      title,
      description,
      start_date,
      predicted_duration,
      end_date,
      notes,
      status,
    } = jobData;

    await db.execute(
      "UPDATE jobs SET title = ?, description = ?, start_date = ?, predicted_duration = ?, end_date = ?, notes = ?, status = ? WHERE id = ?",
      [
        title,
        description,
        start_date,
        predicted_duration,
        end_date,
        notes,
        status,
        id,
      ]
    );

    return this.getJobById(id);
  }

  // Delete job
  async deleteJob(id) {
    const [result] = await db.execute("DELETE FROM jobs WHERE id = ?", [id]);
    return result.affectedRows > 0;
  }
}

module.exports = new JobRepository();
