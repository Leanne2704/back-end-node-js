CREATE TABLE branches (
    id INT AUTO_INCREMENT PRIMARY KEY,
    branch_name VARCHAR(100) NOT NULL,
    manager_id INT,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    created_by INT,
    updated_by INT
    -- FOREIGN KEY (manager_id) REFERENCES users(id),
    -- FOREIGN KEY (created_by) REFERENCES users(id),     
    -- FOREIGN KEY (updated_by) REFERENCES users(id
);

-- add foreign key constraint to users table for branch
-- add forgeign key here to link manager to a user