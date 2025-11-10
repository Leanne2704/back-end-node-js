-- Add foreign key constraints to existing tables
-- Run this after all tables have been created

-- Add foreign key from users table to branches table
ALTER TABLE users
    ADD CONSTRAINT fk_users_branch
    FOREIGN KEY (branch_id) REFERENCES branches(id);

-- Add foreign key from branches table to users table (manager)
ALTER TABLE branches
    ADD CONSTRAINT fk_branches_manager
    FOREIGN KEY (manager_id) REFERENCES users(id);

-- Add foreign keys for jobs table
ALTER TABLE jobs
    ADD CONSTRAINT fk_jobs_created_by
    FOREIGN KEY (created_by) REFERENCES users(id);

ALTER TABLE jobs
    ADD CONSTRAINT fk_jobs_updated_by
    FOREIGN KEY (updated_by) REFERENCES users(id);

-- Add foreign keys for tasks table
ALTER TABLE tasks
    ADD CONSTRAINT fk_tasks_job
    FOREIGN KEY (job_id) REFERENCES jobs(id);

ALTER TABLE tasks
    ADD CONSTRAINT fk_tasks_created_by
    FOREIGN KEY (created_by) REFERENCES users(id);

ALTER TABLE tasks
    ADD CONSTRAINT fk_tasks_updated_by
    FOREIGN KEY (updated_by) REFERENCES users(id);

-- Create many-to-many relationship table for tasks and users
CREATE TABLE task_users (
    task_id INT NOT NULL,
    user_id INT NOT NULL,
    assigned_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    PRIMARY KEY (task_id, user_id),
    FOREIGN KEY (task_id) REFERENCES tasks(id) ON DELETE CASCADE,
    FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE
);