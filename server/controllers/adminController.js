// =========================================
// D.E.T Fx — Admin Controller
// =========================================

const fileDb = require('../utils/fileDb');
const config = require('../config/config');

/**
 * GET /admin
 * Render admin dashboard (serves admin.html from views)
 */
function adminDashboard(req, res) {
  res.sendFile('admin.html', { root: require('path').join(__dirname, '../views') });
}

/**
 * POST /admin/login
 * Validates admin credentials and sets session
 */
function adminLogin(req, res) {
  const { username, password } = req.body;

  if (
    username === config.admin.username &&
    password === config.admin.password
  ) {
    req.session.isAdmin = true;
    return res.json({ success: true });
  }

  return res.status(401).json({ success: false, message: 'Invalid credentials.' });
}

/**
 * POST /admin/logout
 */
function adminLogout(req, res) {
  req.session.destroy();
  res.json({ success: true });
}

/**
 * GET /admin/api/transactions
 * Returns all transactions as JSON
 */
function getTransactions(req, res) {
  try {
    let transactions = fileDb.getAllTransactions();

    // Filter by status
    const { status, search, plan } = req.query;
    if (status && status !== 'all') {
      transactions = transactions.filter(t => t.status === status);
    }
    if (plan && plan !== 'all') {
      transactions = transactions.filter(t => t.plan === plan);
    }
    if (search) {
      const q = search.toLowerCase();
      transactions = transactions.filter(t =>
        t.reference?.toLowerCase().includes(q) ||
        t.email?.toLowerCase().includes(q) ||
        t.name?.toLowerCase().includes(q)
      );
    }

    // Sort newest first
    transactions.sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));

    const stats = fileDb.getStats();

    return res.json({ success: true, transactions, stats });
  } catch (err) {
    return res.status(500).json({ success: false, message: 'Error loading transactions.' });
  }
}

module.exports = {
  adminDashboard,
  adminLogin,
  adminLogout,
  getTransactions,
};
