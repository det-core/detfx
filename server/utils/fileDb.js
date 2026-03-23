// =========================================
// D.E.T Fx — File DB Utility
// JSON file-based storage for transactions
// =========================================

const fs = require('fs');
const path = require('path');

const DB_PATH = path.join(__dirname, '../data/transactions.json');

// Ensure the data file exists
function ensureDb() {
  if (!fs.existsSync(DB_PATH)) {
    fs.writeFileSync(DB_PATH, JSON.stringify({ transactions: [] }, null, 2));
  }
}

// Read all data
function readDb() {
  ensureDb();
  try {
    const raw = fs.readFileSync(DB_PATH, 'utf8');
    return JSON.parse(raw);
  } catch (err) {
    console.error('[FileDB] Read error:', err.message);
    return { transactions: [] };
  }
}

// Write all data
function writeDb(data) {
  try {
    fs.writeFileSync(DB_PATH, JSON.stringify(data, null, 2));
    return true;
  } catch (err) {
    console.error('[FileDB] Write error:', err.message);
    return false;
  }
}

// Get all transactions
function getAllTransactions() {
  const db = readDb();
  return db.transactions || [];
}

// Find transaction by reference
function findByReference(reference) {
  const transactions = getAllTransactions();
  return transactions.find(t => t.reference === reference) || null;
}

// Find transaction by ID
function findById(id) {
  const transactions = getAllTransactions();
  return transactions.find(t => t.id === id) || null;
}

// Create a new transaction record
function createTransaction(data) {
  const db = readDb();
  const transaction = {
    id: generateId(),
    reference: data.reference,
    plan: data.plan,
    amount: data.amount,
    email: data.email || '',
    name: data.name || '',
    status: data.status || 'pending',
    authorizationUrl: data.authorizationUrl || '',
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
    verifiedAt: null,
    paystackData: null,
  };

  db.transactions.push(transaction);
  writeDb(db);
  return transaction;
}

// Update transaction status
function updateTransaction(reference, updates) {
  const db = readDb();
  const index = db.transactions.findIndex(t => t.reference === reference);
  if (index === -1) return null;

  db.transactions[index] = {
    ...db.transactions[index],
    ...updates,
    updatedAt: new Date().toISOString(),
  };

  writeDb(db);
  return db.transactions[index];
}

// Mark transaction as paid
function markAsPaid(reference, paystackData) {
  return updateTransaction(reference, {
    status: 'paid',
    verifiedAt: new Date().toISOString(),
    paystackData,
  });
}

// Mark transaction as failed
function markAsFailed(reference) {
  return updateTransaction(reference, {
    status: 'failed',
  });
}

// Generate a simple unique ID
function generateId() {
  return 'txn_' + Date.now() + '_' + Math.random().toString(36).substr(2, 6);
}

// Get summary stats
function getStats() {
  const transactions = getAllTransactions();
  const paid = transactions.filter(t => t.status === 'paid');
  const pending = transactions.filter(t => t.status === 'pending');
  const failed = transactions.filter(t => t.status === 'failed');
  const totalRevenue = paid.reduce((sum, t) => sum + (t.amount || 0), 0);

  return {
    total: transactions.length,
    paid: paid.length,
    pending: pending.length,
    failed: failed.length,
    totalRevenue,
  };
}

module.exports = {
  getAllTransactions,
  findByReference,
  findById,
  createTransaction,
  updateTransaction,
  markAsPaid,
  markAsFailed,
  getStats,
};
