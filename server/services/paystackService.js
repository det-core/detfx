// =========================================
// D.E.T Fx — Paystack Service
// All Paystack API interactions live here
// =========================================

const https = require('https');
const config = require('../config/config');

// Helper: make HTTPS request to Paystack API
function paystackRequest(method, path, body = null) {
  return new Promise((resolve, reject) => {
    const options = {
      hostname: 'api.paystack.co',
      port: 443,
      path,
      method,
      headers: {
        Authorization: `Bearer ${config.paystack.secretKey}`,
        'Content-Type': 'application/json',
      },
    };

    const req = https.request(options, (res) => {
      let data = '';
      res.on('data', chunk => { data += chunk; });
      res.on('end', () => {
        try {
          resolve(JSON.parse(data));
        } catch (e) {
          reject(new Error('Invalid JSON response from Paystack'));
        }
      });
    });

    req.on('error', (err) => {
      reject(err);
    });

    if (body) {
      req.write(JSON.stringify(body));
    }

    req.end();
  });
}

/**
 * Initialize a Paystack transaction
 * @param {string} email
 * @param {number} amountInCents - amount in smallest currency unit
 * @param {string} reference - unique transaction reference
 * @param {string} planId - plan identifier for metadata
 * @param {string} customerName
 * @returns {object} Paystack response
 */
async function initializeTransaction({ email, amountInCents, reference, planId, customerName }) {
  const body = {
    email,
    amount: amountInCents,         // Paystack expects amount in smallest unit (cents for USD)
    reference,
    currency: config.paystack.currency,
    callback_url: config.callbacks.successUrl,
    metadata: {
      plan: planId,
      customer_name: customerName || '',
      source: 'D.E.T Fx Website',
      cancel_action: config.callbacks.cancelUrl,
    },
    channels: ['card', 'bank', 'ussd', 'qr', 'mobile_money', 'bank_transfer'],
  };

  const response = await paystackRequest('POST', '/transaction/initialize', body);
  return response;
}

/**
 * Verify a Paystack transaction by reference
 * @param {string} reference
 * @returns {object} Paystack verification response
 */
async function verifyTransaction(reference) {
  const encodedRef = encodeURIComponent(reference);
  const response = await paystackRequest('GET', `/transaction/verify/${encodedRef}`);
  return response;
}

module.exports = {
  initializeTransaction,
  verifyTransaction,
};
