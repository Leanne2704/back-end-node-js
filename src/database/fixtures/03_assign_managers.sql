-- Update branches to assign managers
-- This sets the manager_id for each branch

UPDATE branches SET manager_id = 2 WHERE id = 1; -- London gets Manager London (user id 2)
UPDATE branches SET manager_id = 3 WHERE id = 2; -- Manchester gets Manager Manchester (user id 3)  
UPDATE branches SET manager_id = 4 WHERE id = 3; -- Cardiff gets Manager Cardiff (user id 4)