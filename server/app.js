// =========================================
// D.E.T Fx — Express Server (app.js)
// =========================================

const express = require('express');
const path = require('path');
const cors = require('cors');
const helmet = require('helmet');
const rateLimit = require('express-rate-limit');
const session = require('express-session');

const config = require('./config/config');
const paymentRoutes = require('./routes/paymentRoutes');
const adminRoutes = require('./routes/adminRoutes');
const { errorHandler, notFound } = require('./middleware/errorHandler');

const app = express();

// ---- Security ----
app.use(helmet({
  contentSecurityPolicy: false, // Disable for simplicity; tighten in production
}));

// ---- CORS ----
app.use(cors({
  origin: config.corsOrigins,
  methods: ['GET', 'POST'],
  credentials: true,
}));

// ---- Body Parsing ----
app.use(express.json({ limit: '10kb' }));
app.use(express.urlencoded({ extended: false, limit: '10kb' }));

// ---- Session ----
app.use(session({
  secret: config.admin.sessionSecret,
  resave: false,
  saveUninitialized: false,
  cookie: {
    secure: config.nodeEnv === 'production',
    httpOnly: true,
    maxAge: 2 * 60 * 60 * 1000, // 2 hours
  },
}));

// ---- Rate Limiting ----
const limiter = rateLimit({
  windowMs: config.rateLimit.windowMs,
  max: config.rateLimit.max,
  standardHeaders: true,
  legacyHeaders: false,
  message: { success: false, message: 'Too many requests. Please try again later.' },
});
app.use('/api/', limiter);

// ---- Serve Frontend Static Files ----
// In production, the frontend (public/) is typically served separately (Netlify/static host).
// This serves it from the backend for local development convenience.
app.use(express.static(path.join(__dirname, '../public')));

// ---- API Routes ----
app.use('/api/payment', paymentRoutes);

// ---- Admin Routes ----
app.use('/admin', adminRoutes);

// ---- Health Check ----
app.get('/health', (req, res) => {
  res.json({ status: 'ok', service: 'D.E.T Fx API', timestamp: new Date().toISOString() });
});

// ---- Fallback for SPA-style pages ----
app.get('*', (req, res) => {
  // If it's an API call that wasn't matched, return 404 JSON
  if (req.path.startsWith('/api/')) {
    return notFound(req, res);
  }
  // Otherwise serve index.html for any unmatched frontend routes
  res.sendFile(path.join(__dirname, '../public/404.html'));
});

// ---- Error Handler ----
app.use(errorHandler);

// ---- Start Server ----
const PORT = config.port || 3000;
app.listen(PORT, () => {
  console.log(`\n✦ D.E.T Fx Server running on http://localhost:${PORT}`);
  console.log(`  Environment : ${config.nodeEnv}`);
  console.log(`  Frontend    : http://localhost:${PORT}`);
  console.log(`  Admin Panel : http://localhost:${PORT}/admin`);
  console.log(`  Health      : http://localhost:${PORT}/health\n`);
});

module.exports = app;
