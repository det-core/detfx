// =========================================
// D.E.T Fx — Payment Routes
// =========================================

const express = require('express');
const router = express.Router();
const paymentController = require('../controllers/paymentController');

// POST /api/payment/initialize
router.post('/initialize', paymentController.initializePayment);

// GET /api/payment/verify/:reference
router.get('/verify/:reference', paymentController.verifyPayment);

// GET /api/payment/status/:reference
router.get('/status/:reference', paymentController.getPaymentStatus);

module.exports = router;
