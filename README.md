# D.E.T Fx — Full Production Website

**Premium Forex Signal & VIP Membership Website**  
Built by Wealth Fx | Powered by Paystack

---

## Project Structure

```
DET-Fx/
├── public/              ← Frontend (deploy to Netlify or any static host)
│   ├── index.html
│   ├── vip-success.html
│   ├── vip-cancel.html
│   ├── 404.html
│   ├── about.html
│   ├── pricing.html
│   ├── contact.html
│   ├── css/
│   │   ├── style.css
│   │   ├── animations.css
│   │   └── responsive.css
│   ├── js/
│   │   ├── config.js     ← Frontend config (safe/public values only)
│   │   ├── main.js
│   │   ├── pricing.js
│   │   ├── payment.js
│   │   ├── ui.js
│   │   └── faq.js
│   └── assets/
│
└── server/              ← Backend (deploy to Render, Railway, or VPS)
    ├── app.js           ← Express entry point
    ├── package.json
    ├── config/
    │   └── config.js    ← ⚠ SECRET CONFIG — never expose this
    ├── routes/
    ├── controllers/
    ├── services/
    ├── middleware/
    ├── utils/
    ├── data/
    │   └── transactions.json
    └── views/
        └── admin.html
```

---

## Quick Start

### 1. Install backend dependencies

```bash
cd server
npm install
```

### 2. Configure your Paystack keys

Open `server/config/config.js` and replace:

```js
secretKey: 'sk_test_YOUR_PAYSTACK_SECRET_KEY_HERE',
publicKey: 'pk_test_YOUR_PAYSTACK_PUBLIC_KEY_HERE',
```

Also update:
- `callbacks.successUrl` — your live frontend `/vip-success.html` URL
- `callbacks.cancelUrl` — your live frontend `/vip-cancel.html` URL
- `corsOrigins` — add your live frontend domain
- `admin.password` — change to a strong password
- `admin.sessionSecret` — change to a random string

### 3. Update frontend API base URL

Open `public/js/config.js` and set:

```js
apiBase: 'https://your-backend-url.com/api',
```

### 4. Run locally

```bash
cd server
npm run dev    # with nodemon (auto-restart)
# or
npm start      # production start
```

Visit: [http://localhost:3000](http://localhost:3000)  
Admin: [http://localhost:3000/admin](http://localhost:3000/admin)

---

## Deployment

### Frontend — Netlify (recommended)

1. Deploy the `/public` folder to Netlify
2. Update `public/js/config.js` → set `apiBase` to your backend URL
3. Set `_redirects` file if needed for 404 fallback

### Backend — Render / Railway

1. Push the `/server` folder to a GitHub repo
2. Create a new web service on [Render](https://render.com) or [Railway](https://railway.app)
3. Set the start command: `node app.js`
4. The app uses no `.env` — all config is in `server/config/config.js`
5. Make sure to update `config.nodeEnv` to `'production'` on live server

---

## Payment Flow

1. User selects a plan on the frontend
2. Frontend calls `POST /api/payment/initialize` with `{ plan, email, name }`
3. Backend creates a Paystack transaction, saves it locally, returns `authorizationUrl`
4. User is redirected to Paystack payment page
5. After payment, Paystack redirects to `/vip-success.html?reference=XXX`
6. Frontend calls `GET /api/payment/verify/:reference`
7. Backend verifies with Paystack, validates amount, marks transaction as paid
8. Success page shows VIP group link + WhatsApp receipt button

---

## Admin Panel

- URL: `/admin`
- Default credentials: `admin` / `detfx2025admin`
- **Change these in `server/config/config.js` before deploying**

Features:
- View all transactions
- Filter by status (paid/pending/failed)
- Filter by plan (weekly/monthly/yearly)
- Search by reference, email, or name
- Live stats: total, paid, pending, revenue

---

## Plans & Pricing

| Plan    | Price | Period |
|---------|-------|--------|
| Weekly  | $40   | /week  |
| Monthly | $100  | /month |
| Yearly  | $800  | /year  |

Prices are enforced server-side in `server/config/config.js`. The frontend cannot override them.

---

## Security Notes

- Paystack secret key is only in `server/config/config.js` (never in frontend)
- All payment amounts are validated server-side
- Admin routes are session-protected
- Rate limiting applied to all `/api/` routes
- Helmet.js headers enabled
- Input sanitization on all user inputs

---

## Contact

- WhatsApp: [wa.me/2347030626048](https://wa.me/2347030626048)
- Free Group: [Join Free Signals](https://chat.whatsapp.com/CHTykRXaVbQLMezLMZyPdu?mode=gi_t)
- VIP Group: Accessible after verified payment

---

*© 2025 D.E.T Fx — Powered by Wealth Fx. All rights reserved.*
