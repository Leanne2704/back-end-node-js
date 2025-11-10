// Unit tests for authentication middleware
const { requireAuth, requireRole } = require("../../../src/middleware/auth");

// FullstackPractise\auth-backend\test\unit\middleware\auth.test.js

//FullstackPractise\auth-backend\src\middleware\auth.js

describe("Auth Middleware", () => {
  let req, res, next;

  beforeEach(() => {
    req = {
      session: {},
    };
    res = {
      status: jest.fn().mockReturnThis(),
      json: jest.fn(),
    };
    next = jest.fn();
  });

  describe("requireAuth", () => {
    test("should call next() when user is authenticated", () => {
      req.session.user = { id: 1, role: "admin" };

      requireAuth(req, res, next);

      expect(next).toHaveBeenCalled();
    });

    test("should return 401 when user is not authenticated", () => {
      requireAuth(req, res, next);

      expect(res.status).toHaveBeenCalledWith(401);
      expect(res.json).toHaveBeenCalledWith({
        error: "Authentication required",
      });
      expect(next).not.toHaveBeenCalled();
    });
  });

  describe("requireRole", () => {
    test("should call next() when user has required role", () => {
      req.session.user = { id: 1, role: "admin" };
      const middleware = requireRole(["admin"]);

      middleware(req, res, next);

      expect(next).toHaveBeenCalled();
    });

    test("should return 403 when user does not have required role", () => {
      req.session.user = { id: 1, role: "worker" };
      const middleware = requireRole(["admin"]);

      middleware(req, res, next);

      expect(res.status).toHaveBeenCalledWith(403);
      expect(res.json).toHaveBeenCalledWith({
        error: "Insufficient permissions",
      });
      expect(next).not.toHaveBeenCalled();
    });

    test("should return 401 when user is not authenticated", () => {
      const middleware = requireRole(["admin"]);

      middleware(req, res, next);

      expect(res.status).toHaveBeenCalledWith(401);
      expect(res.json).toHaveBeenCalledWith({
        error: "Authentication required",
      });
      expect(next).not.toHaveBeenCalled();
    });
  });
});
