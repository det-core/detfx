// =========================================
// D.E.T Fx — Backend Config
// KEEP THIS FILE PRIVATE. Never expose to frontend.
// =========================================

const config = {
  // Server
  port: 3000,
  nodeEnv: 'development', // 'production' on live server

  // Paystack — replace with your real keys
  paystack: {
    secretKey: 'sk_live_9878e0da1acf28502ee89ce4e692e99fa88d1d28', // Replace with real key
    publicKey: 'pk_live_03fa82ae8e5a7e2bd1f81b49f8db6380a833a044', // For reference only
    baseUrl: 'https://api.paystack.co',
    currency: 'USD',
  },

  // Callback URLs — update for production
  callbacks: {
    successUrl: 'http://localhost:3000/vip-success.html', // Frontend success page
    cancelUrl: 'http://localhost:3000/vip-cancel.html',
  },

  // VIP Plans — authoritative plan definitions (backend controls this)
  plans: {
    weekly: {
      id: 'weekly',
      name: 'Weekly Plan',
      amount: 40,       // USD
      amountKobo: 4000, // For Paystack in USD cents (Paystack uses smallest currency unit)
      description: 'D.E.T Fx VIP — Weekly Access',
    },
    monthly: {
      id: 'monthly',
      name: 'Monthly Plan',
      amount: 100,
      amountKobo: 10000,
      description: 'D.E.T Fx VIP — Monthly Access',
    },
    yearly: {
      id: 'yearly',
      name: 'Yearly Plan',
      amount: 800,
      amountKobo: 80000,
      description: 'D.E.T Fx VIP — Yearly Access',
    },
  },

  // Admin credentials — change before deploying
  admin: {
    username: 'admin',
    password: 'Wealth32009#', // Change this to a strong password
    sessionSecret: 'detfx_session_secret_2025', // Change this to a random string
  },

  // CORS — add your frontend domain
  corsOrigins: [
    'http://localhost:3000',
    'http://localhost:5500',
    'https://detfx.com', // Add your real domain here
  ],

  // Rate limiting
  rateLimit: {
    windowMs: 15 * 60 * 1000, // 15 minutes
    max: 50,
  },
};

module.exports = config;
