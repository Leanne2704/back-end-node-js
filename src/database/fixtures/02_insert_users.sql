-- Test data for users
-- Insert 1 admin, 3 managers, 6 workers
-- Note: Passwords are hashed versions of 'password123'

-- Admin user (no branch assignment)
INSERT INTO users (first_name, last_name, email, password_hash, role, branch_id) VALUES 
('Admin', 'Smith', 'admin@company.com', '$2b$10$example.hash.for.password123', 'admin', NULL);

-- Manager users (will be assigned to branches later)
INSERT INTO users (first_name, last_name, email, password_hash, role, branch_id) VALUES 
('Fred', 'London', 'manager.london@company.com', '$2b$10$example.hash.for.password123', 'manager', 1),
('Elaine', 'Manchester', 'manager.manchester@company.com', '$2b$10$example.hash.for.password123', 'manager', 2),
('Sally', 'Cardiff', 'manager.cardiff@company.com', '$2b$10$example.hash.for.password123', 'manager', 3);

-- Worker users (2 per branch)
INSERT INTO users (first_name, last_name, email, password_hash, role, branch_id) VALUES 
('John', 'Worker', 'john.worker@company.com', '$2b$10$example.hash.for.password123', 'worker', 1),
('Jane', 'Worker', 'jane.worker@company.com', '$2b$10$example.hash.for.password123', 'worker', 1),
('Mike', 'Worker', 'mike.worker@company.com', '$2b$10$example.hash.for.password123', 'worker', 2),
('Sarah', 'Worker', 'sarah.worker@company.com', '$2b$10$example.hash.for.password123', 'worker', 2),
('Tom', 'Worker', 'tom.worker@company.com', '$2b$10$example.hash.for.password123', 'worker', 3),
('Lisa', 'Worker', 'lisa.worker@company.com', '$2b$10$example.hash.for.password123', 'worker', 3);