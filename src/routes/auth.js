// Authentication routes
const express = require("express");
const bcrypt = require("bcrypt");
const db = require("../config/database");
const { requireAuth, requireRole } = require("../middleware/auth");

const router = express.Router();

// Login route
router.post("/login", async (req, res) => {
  try {
    const { email, password } = req.body;

    // Validate input
    if (!email || !password) {
      return res.status(400).json({ error: "Email and password are required" });
    }

    // Find user in database
    const [users] = await db.execute("SELECT * FROM users WHERE email = ?", [
      email,
    ]);

    if (users.length === 0) {
      return res.status(401).json({ error: "Invalid email or password" });
    }

    const user = users[0];

    // Check password (for now, just compare directly - we'll hash later)
    // const passwordMatch = await bcrypt.compare(password, user.password_hash);
    const passwordMatch = password === "password123"; // Temporary for testing

    if (!passwordMatch) {
      return res.status(401).json({ error: "Invalid email or password" });
    }

    // Create session
    req.session.user = {
      id: user.id,
      first_name: user.first_name,
      last_name: user.last_name,
      email: user.email,
      role: user.role,
      branch_id: user.branch_id,
    };

    res.json({
      message: "Login successful",
      user: req.session.user,
    });
  } catch (error) {
    console.error("Login error:", error);
    res.status(500).json({ error: "Internal server error" });
  }
});

// Logout route
router.post("/logout", (req, res) => {
  req.session.destroy((err) => {
    if (err) {
      return res.status(500).json({ error: "Could not log out" });
    }
    res.json({ message: "Logout successful" });
  });
});

// Check if user is authenticated
router.get("/me", requireAuth, (req, res) => {
  res.json({ user: req.session.user });
});

// Protected route example - admin only
router.get("/admin", requireRole(["admin"]), (req, res) => {
  res.json({ message: "Welcome to admin area", user: req.session.user });
});

// Protected route example - manager and admin
router.get("/manager", requireRole(["admin", "manager"]), (req, res) => {
  res.json({ message: "Welcome to manager area", user: req.session.user });
});

module.exports = router;
