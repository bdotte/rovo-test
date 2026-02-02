/**
 * User Registration App
 * Implements CCSRE-4533 requirements:
 * - Form with First Name, Last Name, Email (all required)
 * - Shows list of users after form submission
 * - Provides button to add more users
 * 
 * @version 1.0.0
 * @author Ben Dotte
 * @see https://acquia.atlassian.net/browse/CCSRE-4533
 */

class UserRegistrationApp {
  constructor() {
    this.users = [];
    this.form = document.getElementById('user-form');
    this.formContainer = document.getElementById('form-container');
    this.userListContainer = document.getElementById('user-list-container');
    this.userList = document.getElementById('user-list');
    this.addMoreBtn = document.getElementById('add-more-btn');
    
    this.init();
  }

  init() {
    this.form.addEventListener('submit', (e) => this.handleSubmit(e));
    this.addMoreBtn.addEventListener('click', () => this.showForm());
    
    // Add real-time validation
    const inputs = this.form.querySelectorAll('input');
    inputs.forEach(input => {
      input.addEventListener('blur', () => this.validateField(input));
      input.addEventListener('input', () => this.clearError(input));
    });
  }

  validateField(input) {
    const value = input.value.trim();
    const errorElement = document.getElementById(`${input.id}-error`);
    let isValid = true;
    let errorMessage = '';

    if (!value) {
      isValid = false;
      errorMessage = `${this.getFieldLabel(input.id)} is required`;
    } else if (input.type === 'email' && !this.isValidEmail(value)) {
      isValid = false;
      errorMessage = 'Please enter a valid email address';
    }

    if (!isValid) {
      input.classList.add('invalid');
      errorElement.textContent = errorMessage;
    } else {
      input.classList.remove('invalid');
      errorElement.textContent = '';
    }

    return isValid;
  }

  clearError(input) {
    const errorElement = document.getElementById(`${input.id}-error`);
    if (input.value.trim()) {
      input.classList.remove('invalid');
      errorElement.textContent = '';
    }
  }

  getFieldLabel(fieldId) {
    const labels = {
      firstName: 'First Name',
      lastName: 'Last Name',
      email: 'Email Address'
    };
    return labels[fieldId] || fieldId;
  }

  isValidEmail(email) {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
  }

  validateForm() {
    const inputs = this.form.querySelectorAll('input');
    let isValid = true;
    
    inputs.forEach(input => {
      if (!this.validateField(input)) {
        isValid = false;
      }
    });

    return isValid;
  }

  handleSubmit(e) {
    e.preventDefault();

    if (!this.validateForm()) {
      return;
    }

    const user = {
      firstName: document.getElementById('firstName').value.trim(),
      lastName: document.getElementById('lastName').value.trim(),
      email: document.getElementById('email').value.trim(),
      id: Date.now()
    };

    this.users.push(user);
    this.form.reset();
    this.renderUserList();
    this.showUserList();
  }

  renderUserList() {
    this.userList.innerHTML = this.users.map(user => `
      <li data-user-id="${user.id}">
        <strong>${this.escapeHtml(user.firstName)} ${this.escapeHtml(user.lastName)}</strong>
        <span>${this.escapeHtml(user.email)}</span>
      </li>
    `).join('');
  }

  escapeHtml(text) {
    const div = document.createElement('div');
    div.textContent = text;
    return div.innerHTML;
  }

  showUserList() {
    this.formContainer.classList.add('hidden');
    this.userListContainer.classList.remove('hidden');
  }

  showForm() {
    this.formContainer.classList.remove('hidden');
    this.userListContainer.classList.add('hidden');
  }

  // Public method to get users (useful for testing)
  getUsers() {
    return [...this.users];
  }
}

// Initialize the app when DOM is ready
document.addEventListener('DOMContentLoaded', () => {
  window.app = new UserRegistrationApp();
});

// Export for testing
if (typeof module !== 'undefined' && module.exports) {
  module.exports = UserRegistrationApp;
}
