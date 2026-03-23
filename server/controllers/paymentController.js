// =========================================
// D.E.T Fx — Payment Controller
// Handles initialize and verify logic
// =========================================

const config = require('../config/config');
const paystackService = require('../services/paystackService');
const fileDb = require('../utils/fileDb');
const { generateReference, sanitize, successResponse, errorResponse } = require('../utils/helpers');
const { validateInitRequest, validateReference } = require('../utils/validators');

/**
 * POST /api/payment/initialize
 * Initializes a Paystack payment transaction
 */
async function initializePayment(req, res) {
  try {
    const { plan, email, name } = req.body;

    // Validate input
    const validation = validateInitRequest(req.body);
    if (!validation.valid) {
      return errorResponse(res, validation.errors.join(' '), 400);
    }

    const planConfig = config.plans[plan];
    const cleanEmail = sanitize(email).toLowerCase();
    const cleanName = sanitize(name || 'D.E.T Fx Customer');

    // Generate unique reference
    const reference = generateReference();

    // Initialize with Paystack
    let paystackResponse;
    try {
      paystackResponse = await paystackService.initializeTransaction({
        email: cleanEmail,
        amountInCents: planConfig.amountKobo,
        reference,
        planId: plan,
        customerName: cleanName,
      });
    } catch (paystackErr) {
      console.error('[Payment] Paystack init error:', paystackErr.message);
      return errorResponse(res, 'Payment gateway error. Please try again later.', 502);
    }

    if (!paystackResponse.status || !paystackResponse.data?.authorization_url) {
      console.error('[Payment] Paystack init failed:', paystackResponse.message);
      return errorResponse(res, paystackResponse.message || 'Failed to initialize payment.', 400);
    }

    // Save transaction record
    fileDb.createTransaction({
      reference,
      plan,
      amount: planConfig.amount,
      email: cleanEmail,
      name: cleanName,
      status: 'pending',
      authorizationUrl: paystackResponse.data.authorization_url,
    });

    console.log(`[Payment] Initialized: ${reference} | Plan: ${plan} | Email: ${cleanEmail}`);

    return successResponse(res, {
      authorizationUrl: paystackResponse.data.authorization_url,
      reference,
      accessCode: paystackResponse.data.access_code,
    });

  } catch (err) {
    console.error('[Payment] Unexpected init error:', err.message);
    return errorResponse(res, 'An unexpected error occurred. Please try again.', 500);
  }
}

/**
 * GET /api/payment/verify/:reference
 * Verifies a Paystack transaction after callback
 */
async function verifyPayment(req, res) {
  try {
    const { reference } = req.params;

    // Validate reference
    if (!validateReference(reference)) {
      return errorResponse(res, 'Invalid reference format.', 400);
    }

    // Check local DB first
    const transaction = fileDb.findByReference(reference);

    // If already verified and paid, return cached success
    if (transaction && transaction.status === 'paid') {
      console.log(`[Payment] Cached verified: ${reference}`);
      return successResponse(res, {
        verified: true,
        plan: transaction.plan,
        amount: transaction.amount,
        reference,
        message: 'Payment already verified.',
      });
    }

    // Verify with Paystack
    let paystackResponse;
    try {
      paystackResponse = await paystackService.verifyTransaction(reference);
    } catch (paystackErr) {
      console.error('[Payment] Paystack verify error:', paystackErr.message);
      return errorResponse(res, 'Could not connect to payment gateway. Please contact support.', 502);
    }

    if (!paystackResponse.status || !paystackResponse.data) {
      fileDb.markAsFailed(reference);
      return errorResponse(res, paystackResponse.message || 'Verification failed.', 400);
    }

    const txData = paystackResponse.data;

    // Check payment status
    if (txData.status !== 'success') {
      fileDb.markAsFailed(reference);
      return errorResponse(res, `Payment status: ${txData.status}. Payment was not successful.`, 400);
    }

    // Determine plan from transaction or Paystack metadata
    const planId = transaction?.plan || txData.metadata?.plan;
    const planConfig = config.plans[planId];

    if (!planConfig) {
      console.error(`[Payment] Unknown plan on verify: ${planId}`);
      fileDb.markAsFailed(reference);
      return errorResponse(res, 'Could not determine payment plan. Please contact support.', 400);
    }

    // Validate amount paid matches expected plan amount
    const paidAmountCents = txData.amount; // Paystack returns in smallest unit
    const expectedAmountCents = planConfig.amountKobo;

    if (paidAmountCents < expectedAmountCents) {
      console.warn(`[Payment] Amount mismatch: paid ${paidAmountCents}, expected ${expectedAmountCents}`);
      fileDb.markAsFailed(reference);
      return errorResponse(res, 'Payment amount does not match the selected plan. Please contact support.', 400);
    }

    // Mark as paid
    fileDb.markAsPaid(reference, {
      paystackRef: txData.reference,
      status: txData.status,
      amount: txData.amount,
      currency: txData.currency,
      paidAt: txData.paid_at,
      channel: txData.channel,
    });

    console.log(`[Payment] Verified successfully: ${reference} | Plan: ${planId}`);

    return successResponse(res, {
      verified: true,
      plan: planId,
      amount: planConfig.amount,
      reference,
      message: 'Payment verified successfully.',
    });

  } catch (err) {
    console.error('[Payment] Unexpected verify error:', err.message);
    return errorResponse(res, 'An unexpected error occurred during verification.', 500);
  }
}

/**
 * GET /api/payment/status/:reference
 * Returns the current status of a transaction from local DB
 */
async function getPaymentStatus(req, res) {
  try {
    const { reference } = req.params;

    if (!validateReference(reference)) {
      return errorResponse(res, 'Invalid reference.', 400);
    }

    const transaction = fileDb.findByReference(reference);
    if (!transaction) {
      return errorResponse(res, 'Transaction not found.', 404);
    }

    return successResponse(res, {
      reference: transaction.reference,
      plan: transaction.plan,
      status: transaction.status,
      amount: transaction.amount,
      createdAt: transaction.createdAt,
    });
  } catch (err) {
    console.error('[Payment] Status check error:', err.message);
    return errorResponse(res, 'Error fetching payment status.', 500);
  }
}

module.exports = {
  initializePayment,
  verifyPayment,
  getPaymentStatus,
};
