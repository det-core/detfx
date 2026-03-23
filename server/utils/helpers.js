// =========================================
// D.E.T Fx — Helpers
// =========================================

const crypto = require('crypto');

// Generate a unique Paystack-compatible reference
function generateReference() {
  const timestamp = Date.now().toString(36).toUpperCase();
  const random = crypto.randomBytes(4).toString('hex').toUpperCase();
  return `DETFX-${timestamp}-${random}`;
}

// Format amount for display
function formatAmount(amount, currency = 'USD') {
  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency,
    minimumFractionDigits: 0,
  }).format(amount);
}

// Sanitize string input
function sanitize(str) {
  if (typeof str !== 'string') return '';
  return str.trim().replace(/[<>"']/g, '');
}

// Validate email
function isValidEmail(email) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}

// Build success response
function successResponse(res, data, statusCode = 200) {
  return res.status(statusCode).json({
    success: true,
    ...data,
  });
}

// Build error response
function errorResponse(res, message, statusCode = 400) {
  return res.status(statusCode).json({
    success: false,
    message,
  });
}

module.exports = {
  generateReference,
  formatAmount,
  sanitize,
  isValidEmail,
  successResponse,
  errorResponse,
};
