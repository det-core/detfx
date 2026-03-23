// =========================================
// D.E.T Fx — Validators
// =========================================

const config = require('../config/config');
const { isValidEmail } = require('./helpers');

// Validate payment initialization request
function validateInitRequest(body) {
  const errors = [];

  const { plan, email, name } = body;

  if (!plan) {
    errors.push('Plan is required.');
  } else if (!config.plans[plan]) {
    errors.push(`Invalid plan. Must be one of: ${Object.keys(config.plans).join(', ')}.`);
  }

  if (!email) {
    errors.push('Email is required.');
  } else if (!isValidEmail(email)) {
    errors.push('A valid email address is required.');
  }

  if (name && typeof name !== 'string') {
    errors.push('Name must be a string.');
  }

  return {
    valid: errors.length === 0,
    errors,
  };
}

// Validate a transaction reference string
function validateReference(reference) {
  if (!reference || typeof reference !== 'string') return false;
  if (reference.length < 5 || reference.length > 120) return false;
  // Allow alphanumeric, dashes, underscores
  return /^[a-zA-Z0-9_\-]+$/.test(reference);
}

module.exports = {
  validateInitRequest,
  validateReference,
};
