/**
 * Tests for User Registration App
 * Verifies CCSRE-4533 requirements:
 * - Form with First Name, Last Name, Email (all required)
 * - Shows list of users after form submission
 * - Provides button to add more users
 */

const fs = require('fs');
const path = require('path');

describe('User Registration App', () => {
  let UserRegistrationApp;

  beforeEach(() => {
    // Load HTML structure
    const html = fs.readFileSync(
      path.resolve(__dirname, '../public/index.html'),
      'utf8'
    );
    document.body.innerHTML = html;

    // Load app module fresh for each test
    jest.resetModules();
    UserRegistrationApp = require('../public/app.js');
  });

  afterEach(() => {
    document.body.innerHTML = '';
  });

  describe('Form Structure', () => {
    test('should have a form with id "user-form"', () => {
      const form = document.getElementById('user-form');
      expect(form).not.toBeNull();
      expect(form.tagName).toBe('FORM');
    });

    test('should have firstName input field', () => {
      const input = document.getElementById('firstName');
      expect(input).not.toBeNull();
      expect(input.hasAttribute('required')).toBe(true);
    });

    test('should have lastName input field', () => {
      const input = document.getElementById('lastName');
      expect(input).not.toBeNull();
      expect(input.hasAttribute('required')).toBe(true);
    });

    test('should have email input field', () => {
      const input = document.getElementById('email');
      expect(input).not.toBeNull();
      expect(input.type).toBe('email');
      expect(input.hasAttribute('required')).toBe(true);
    });

    test('should have submit button', () => {
      const button = document.querySelector('button[type="submit"]');
      expect(button).not.toBeNull();
    });
  });

  describe('User List Container', () => {
    test('should have user list container', () => {
      const container = document.getElementById('user-list-container');
      expect(container).not.toBeNull();
    });

    test('should have user list element', () => {
      const list = document.getElementById('user-list');
      expect(list).not.toBeNull();
      expect(list.tagName).toBe('UL');
    });

    test('should have "Add More Users" button', () => {
      const button = document.getElementById('add-more-btn');
      expect(button).not.toBeNull();
      expect(button.textContent).toContain('Add More');
    });

    test('user list container should be initially hidden', () => {
      const container = document.getElementById('user-list-container');
      expect(container.classList.contains('hidden')).toBe(true);
    });
  });

  describe('App Initialization', () => {
    test('should create app instance', () => {
      const app = new UserRegistrationApp();
      expect(app).toBeInstanceOf(UserRegistrationApp);
    });

    test('should initialize with empty users array', () => {
      const app = new UserRegistrationApp();
      expect(app.getUsers()).toEqual([]);
    });
  });

  describe('Email Validation', () => {
    test('should validate correct email format', () => {
      const app = new UserRegistrationApp();
      expect(app.isValidEmail('test@example.com')).toBe(true);
      expect(app.isValidEmail('user.name@domain.org')).toBe(true);
    });

    test('should reject invalid email format', () => {
      const app = new UserRegistrationApp();
      expect(app.isValidEmail('invalid')).toBe(false);
      expect(app.isValidEmail('invalid@')).toBe(false);
      expect(app.isValidEmail('@domain.com')).toBe(false);
      expect(app.isValidEmail('no spaces@domain.com')).toBe(false);
    });
  });

  describe('Form Submission', () => {
    test('should add user on valid form submission', () => {
      const app = new UserRegistrationApp();
      
      // Fill in form fields
      document.getElementById('firstName').value = 'John';
      document.getElementById('lastName').value = 'Doe';
      document.getElementById('email').value = 'john.doe@example.com';

      // Submit form
      const form = document.getElementById('user-form');
      form.dispatchEvent(new Event('submit'));

      // Verify user was added
      const users = app.getUsers();
      expect(users).toHaveLength(1);
      expect(users[0].firstName).toBe('John');
      expect(users[0].lastName).toBe('Doe');
      expect(users[0].email).toBe('john.doe@example.com');
    });

    test('should show user list after submission', () => {
      const app = new UserRegistrationApp();
      
      // Fill in form fields
      document.getElementById('firstName').value = 'Jane';
      document.getElementById('lastName').value = 'Smith';
      document.getElementById('email').value = 'jane.smith@example.com';

      // Submit form
      const form = document.getElementById('user-form');
      form.dispatchEvent(new Event('submit'));

      // Verify user list is shown
      const formContainer = document.getElementById('form-container');
      const userListContainer = document.getElementById('user-list-container');
      expect(formContainer.classList.contains('hidden')).toBe(true);
      expect(userListContainer.classList.contains('hidden')).toBe(false);
    });

    test('should render user in the list', () => {
      const app = new UserRegistrationApp();
      
      // Fill in form fields
      document.getElementById('firstName').value = 'Alice';
      document.getElementById('lastName').value = 'Johnson';
      document.getElementById('email').value = 'alice@example.com';

      // Submit form
      const form = document.getElementById('user-form');
      form.dispatchEvent(new Event('submit'));

      // Verify user appears in list
      const userList = document.getElementById('user-list');
      expect(userList.innerHTML).toContain('Alice');
      expect(userList.innerHTML).toContain('Johnson');
      expect(userList.innerHTML).toContain('alice@example.com');
    });

    test('should not submit form with empty required fields', () => {
      const app = new UserRegistrationApp();
      
      // Leave fields empty
      document.getElementById('firstName').value = '';
      document.getElementById('lastName').value = '';
      document.getElementById('email').value = '';

      // Submit form
      const form = document.getElementById('user-form');
      form.dispatchEvent(new Event('submit'));

      // Verify no user was added
      expect(app.getUsers()).toHaveLength(0);
    });

    test('should not submit form with invalid email', () => {
      const app = new UserRegistrationApp();
      
      // Fill in form with invalid email
      document.getElementById('firstName').value = 'Test';
      document.getElementById('lastName').value = 'User';
      document.getElementById('email').value = 'invalid-email';

      // Submit form
      const form = document.getElementById('user-form');
      form.dispatchEvent(new Event('submit'));

      // Verify no user was added
      expect(app.getUsers()).toHaveLength(0);
    });
  });

  describe('Add More Users Button', () => {
    test('should show form when "Add More" button is clicked', () => {
      const app = new UserRegistrationApp();
      
      // First add a user
      document.getElementById('firstName').value = 'Test';
      document.getElementById('lastName').value = 'User';
      document.getElementById('email').value = 'test@example.com';
      document.getElementById('user-form').dispatchEvent(new Event('submit'));

      // Click "Add More" button
      document.getElementById('add-more-btn').click();

      // Verify form is shown again
      const formContainer = document.getElementById('form-container');
      const userListContainer = document.getElementById('user-list-container');
      expect(formContainer.classList.contains('hidden')).toBe(false);
      expect(userListContainer.classList.contains('hidden')).toBe(true);
    });
  });

  describe('Multiple Users', () => {
    test('should handle multiple user registrations', () => {
      const app = new UserRegistrationApp();
      
      // Add first user
      document.getElementById('firstName').value = 'User';
      document.getElementById('lastName').value = 'One';
      document.getElementById('email').value = 'user1@example.com';
      document.getElementById('user-form').dispatchEvent(new Event('submit'));

      // Click "Add More"
      document.getElementById('add-more-btn').click();

      // Add second user
      document.getElementById('firstName').value = 'User';
      document.getElementById('lastName').value = 'Two';
      document.getElementById('email').value = 'user2@example.com';
      document.getElementById('user-form').dispatchEvent(new Event('submit'));

      // Verify both users exist
      const users = app.getUsers();
      expect(users).toHaveLength(2);
      expect(users[0].email).toBe('user1@example.com');
      expect(users[1].email).toBe('user2@example.com');
    });
  });

  describe('XSS Prevention', () => {
    test('should escape HTML in user input', () => {
      const app = new UserRegistrationApp();
      
      // Test escapeHtml method
      const malicious = '<script>alert("xss")</script>';
      const escaped = app.escapeHtml(malicious);
      expect(escaped).not.toContain('<script>');
      expect(escaped).toContain('&lt;script&gt;');
    });
  });
});
