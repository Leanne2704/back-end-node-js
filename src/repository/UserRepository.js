// User Repository - handles all database operations for users
const db = require("../config/database");

class UserRepository {
  // Create user
  async createUser(userData) {
    const { first_name, last_name, email, password_hash, role, branch_id } =
      userData;

    const [result] = await db.execute(
      "INSERT INTO users (first_name, last_name, email, password_hash, role, branch_id) VALUES (?, ?, ?, ?, ?, ?)",
      [first_name, last_name, email, password_hash, role, branch_id || null]
    );

    return result.insertId;
  }

  // Get user by ID
  async getUserById(id) {
    const [users] = await db.execute("SELECT * FROM users WHERE id = ?", [id]);
    return users[0] || null;
  }

  // Get user by email
  async getUserByEmail(email) {
    const [users] = await db.execute("SELECT * FROM users WHERE email = ?", [
      email,
    ]);
    return users[0] || null;
  }

  // Get all users
  async getAllUsers() {
    const [users] = await db.execute("SELECT * FROM users");
    return users;
  }

  // Update user
  async updateUser(id, userData) {
    const { first_name, last_name, email, role, branch_id } = userData;

    await db.execute(
      "UPDATE users SET first_name = ?, last_name = ?, email = ?, role = ?, branch_id = ? WHERE id = ?",
      [first_name, last_name, email, role, branch_id || null, id]
    );

    return this.getUserById(id);
  }

  // Delete user
  async deleteUser(id) {
    const [result] = await db.execute("DELETE FROM users WHERE id = ?", [id]);
    return result.affectedRows > 0;
  }
}

module.exports = new UserRepository();
