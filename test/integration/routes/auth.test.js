// Integration tests for authentication routes
const request = require("supertest");
const express = require("express");
const session = require("express-session");
const authRoutes = require("../../../src/routes/auth");

// Mock the database
jest.mock("../../../src/config/database");
const db = require("../../../src/config/database");

// Create test app
const createTestApp = () => {
  const app = express();
  app.use(express.json());
  app.use(
    session({
      secret: "test-secret",
      resave: false,
      saveUninitialized: false,
    })
  );
  app.use("/api/auth", authRoutes);
  return app;
};

describe("Auth Routes", () => {
  let app;

  beforeEach(() => {
    app = createTestApp();
    jest.clearAllMocks();
  });

  describe("POST /api/auth/login", () => {
    test("should login successfully with valid credentials", async () => {
      // Mock database response
      db.execute.mockResolvedValue([
        [
          {
            id: 1,
            name: "Test User",
            email: "test@example.com",
            password_hash: "hashed_password",
            role: "admin",
            branch_id: null,
          },
        ],
      ]);

      const response = await request(app).post("/api/auth/login").send({
        email: "test@example.com",
        password: "password123",
      });

      expect(response.status).toBe(200);
      expect(response.body.message).toBe("Login successful");
      expect(response.body.user.email).toBe("test@example.com");
    });

    test("should fail with invalid email", async () => {
      // Mock database response for user not found
      db.execute.mockResolvedValue([[]]);

      const response = await request(app).post("/api/auth/login").send({
        email: "nonexistent@example.com",
        password: "password123",
      });

      expect(response.status).toBe(401);
      expect(response.body.error).toBe("Invalid email or password");
    });

    test("should fail with missing credentials", async () => {
      const response = await request(app).post("/api/auth/login").send({
        email: "test@example.com",
        // missing password
      });

      expect(response.status).toBe(400);
      expect(response.body.error).toBe("Email and password are required");
    });
  });

  describe("POST /api/auth/logout", () => {
    test("should logout successfully", async () => {
      const response = await request(app).post("/api/auth/logout");

      expect(response.status).toBe(200);
      expect(response.body.message).toBe("Logout successful");
    });
  });

  describe("GET /api/auth/me", () => {
    test("should return user info when authenticated", async () => {
      // First login to create session
      db.execute.mockResolvedValue([
        [
          {
            id: 1,
            name: "Test User",
            email: "test@example.com",
            password_hash: "hashed_password",
            role: "admin",
            branch_id: null,
          },
        ],
      ]);

      const agent = request.agent(app);

      await agent.post("/api/auth/login").send({
        email: "test@example.com",
        password: "password123",
      });

      const response = await agent.get("/api/auth/me");

      expect(response.status).toBe(200);
      expect(response.body.user.email).toBe("test@example.com");
    });

    test("should return 401 when not authenticated", async () => {
      const response = await request(app).get("/api/auth/me");

      expect(response.status).toBe(401);
      expect(response.body.error).toBe("Authentication required");
    });
  });
});
