-- Run all fixture files in order
-- This file loads all test data into the database

-- Step 1: Load branches
SOURCE 01_insert_branches.sql;

-- Step 2: Load users
SOURCE 02_insert_users.sql;

-- Step 3: Assign managers to branches
SOURCE 03_assign_managers.sql;