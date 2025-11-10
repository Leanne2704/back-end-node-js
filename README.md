### ProjectPlan

Set up a back end in node.js with express.js
Implement simple session based authentication using email and password
Setting up simple routes / role based so user can only access certain pages.

### Front End

Built in React, New Repo.
We will have the log in box for email and password.
This will be sent to the back end to check.
When use is authenticated, we check what they have access to.

If they are 'admin' role
They can see all branches.

If they are 'manager' role they can only see their branch.

If they are 'worker' role they can only see their information.

# Data set up

So we will need a table to save users and their roles.
A table to save user and password
A table to save store locations -> Branch A, Branch B
A table to save Jobs -> Each job has a location and a 'worker' (user)

So when an admin logs in, they can see all the data of all of the jobs and all the 'workers' assigned.
They can click on a button which will take them to a 'new user sign up page' to add a new user.
They can see a button that says 'assign job' and they can assign a job to any shop or staff member.

When a 'manager' logs in, they can see all jobs assigned to their shop.
They can see a button that says assign job -> But they can only see users allocated to their location.

When a worker logs in, they can only see their jobs.

# Testing

I want to write unit tests using jest for all methods.
On te front end I will use playright to ensure functionality.
