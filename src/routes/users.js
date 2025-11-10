// User Routes
const express = require("express");
const userController = require("../controller/UserController");
const { requireAuth, requireRole } = require("../middleware/auth");

const router = express.Router();

// Create user (admin only)
router.post("/", requireRole(["admin"]), userController.createUser);

// Get all users (admin/manager)
router.get("/", requireRole(["admin", "manager"]), userController.getAllUsers);

// Get user by ID (admin/manager or own profile)
router.get("/id/:id", requireAuth, userController.getUserById);

// Get user by email (admin only)
router.get(
  "/email/:email",
  requireRole(["admin"]),
  userController.getUserByEmail
);

// Update user (admin only)
router.put("/:id", requireRole(["admin"]), userController.updateUser);

// Delete user (admin only)
router.delete("/:id", requireRole(["admin"]), userController.deleteUser);

module.exports = router;
