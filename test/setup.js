// Test setup file
// This file runs before all tests

// Mock database connections for testing
jest.mock("../src/config/database", () => ({
  execute: jest.fn(),
  query: jest.fn(),
}));

// Global test timeout
jest.setTimeout(10000);
