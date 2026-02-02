// Jest setup file
// This file runs before each test file

// Mock localStorage if needed
const localStorageMock = {
  getItem: jest.fn(),
  setItem: jest.fn(),
  removeItem: jest.fn(),
  clear: jest.fn(),
};
global.localStorage = localStorageMock;

// Suppress console errors during tests unless debugging
if (!process.env.DEBUG) {
  global.console.error = jest.fn();
}
