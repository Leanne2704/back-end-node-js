CREATE TABLE tasks (
    id INT AUTO_INCREMENT PRIMARY KEY,
    job_id INT NOT NULL,
    title VARCHAR(255) NOT NULL,
    description TEXT,
    start_date DATE,
    duration INT, -- duration in days/hours
    end_date DATE,
    status VARCHAR(50),
    notes TEXT,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    created_by INT,
    updated_by INT
    -- FOREIGN KEY (job_id) REFERENCES jobs(id),
    -- FOREIGN KEY (created_by) REFERENCES users(id),
    -- FOREIGN KEY (updated_by) REFERENCES users(id)
);