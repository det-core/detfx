// =========================================
// D.E.T Fx — Admin Routes
// =========================================

const express = require('express');
const router = express.Router();
const adminController = require('../controllers/adminController');
const { requireAdmin } = require('../middleware/authMiddleware');

// Admin login page — served from views/admin.html (handles both login and dashboard states)
router.get('/', adminController.adminDashboard);

// Auth endpoints
router.post('/login', adminController.adminLogin);
router.post('/logout', adminController.adminLogout);

// Protected API — transactions
router.get('/api/transactions', requireAdmin, adminController.getTransactions);

module.exports = router;
