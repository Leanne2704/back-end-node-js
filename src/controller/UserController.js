// User Controller - handles business logic for users
const userRepository = require("../repository/UserRepository");
const bcrypt = require("bcrypt");

class UserController {
  // Create user
  async createUser(req, res) {
    try {
      const { first_name, last_name, email, password_hash, role, branch_id } =
        req.body;

      // Validation
      if (!first_name || !last_name || !email || !password_hash || !role) {
        return res.status(400).json({ error: "Missing required fields" });
      }

      // Check if user already exists
      const existingUser = await userRepository.getUserByEmail(email);
      if (existingUser) {
        return res.status(409).json({ error: "User already exists" });
      }

      const userId = await userRepository.createUser({
        first_name,
        last_name,
        email,
        password_hash,
        role,
        branch_id,
      });

      res.status(201).json({
        message: "User created successfully",
        userId,
      });
    } catch (error) {
      console.error("Create user error:", error);
      res.status(500).json({ error: "Internal server error" });
    }
  }

  // Get user by ID
  async getUserById(req, res) {
    try {
      const { id } = req.params;
      const user = await userRepository.getUserById(id);

      if (!user) {
        return res.status(404).json({ error: "User not found" });
      }

      res.json(user);
    } catch (error) {
      console.error("Get user error:", error);
      res.status(500).json({ error: "Internal server error" });
    }
  }

  // Get user by email
  async getUserByEmail(req, res) {
    try {
      const { email } = req.params;
      const user = await userRepository.getUserByEmail(email);

      if (!user) {
        return res.status(404).json({ error: "User not found" });
      }

      res.json(user);
    } catch (error) {
      console.error("Get user error:", error);
      res.status(500).json({ error: "Internal server error" });
    }
  }

  // Get all users
  async getAllUsers(req, res) {
    try {
      const users = await userRepository.getAllUsers();
      res.json(users);
    } catch (error) {
      console.error("Get all users error:", error);
      res.status(500).json({ error: "Internal server error" });
    }
  }

  // Update user
  async updateUser(req, res) {
    try {
      const { id } = req.params;
      const { first_name, last_name, email, role, branch_id } = req.body;

      // Validation
      if (!first_name || !last_name || !email || !role) {
        return res.status(400).json({ error: "Missing required fields" });
      }

      const user = await userRepository.getUserById(id);
      if (!user) {
        return res.status(404).json({ error: "User not found" });
      }

      const updatedUser = await userRepository.updateUser(id, {
        first_name,
        last_name,
        email,
        role,
        branch_id,
      });

      res.json({
        message: "User updated successfully",
        user: updatedUser,
      });
    } catch (error) {
      console.error("Update user error:", error);
      res.status(500).json({ error: "Internal server error" });
    }
  }

  // Delete user
  async deleteUser(req, res) {
    try {
      const { id } = req.params;

      const user = await userRepository.getUserById(id);
      if (!user) {
        return res.status(404).json({ error: "User not found" });
      }

      const deleted = await userRepository.deleteUser(id);

      if (deleted) {
        res.json({ message: "User deleted successfully" });
      } else {
        res.status(500).json({ error: "Failed to delete user" });
      }
    } catch (error) {
      console.error("Delete user error:", error);
      res.status(500).json({ error: "Internal server error" });
    }
  }
}

module.exports = new UserController();
