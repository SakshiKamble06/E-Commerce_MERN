# PureGlow — Full E-Commerce Project

An Amazon-style storefront: React (Vite + Bootstrap) frontend, Express/MongoDB
backend with OTP-based password reset, Stripe online payments, and Cash on
Delivery.

## Folder structure

```
backend/    Express + MongoDB API
frontend/   React (Vite) storefront
```

## 1. Backend setup

```bash
cd backend
npm install
```

Open `.env` and fill in:

- `MONGO_URI` — your MongoDB connection string
- `EMAIL_USER` / `EMAIL_PASS` — a real mailbox for sending OTP & order emails
  (for Gmail, use an "App Password", not your normal password)
- `STRIPE_SECRET_KEY` / `STRIPE_PUBLISHABLE_KEY` — from your Stripe dashboard
  (Developers → API keys, use the **test** keys while developing)
- `STRIPE_WEBHOOK_SECRET` — see the Stripe section below

Start the server:

```bash
npm run dev
```

It runs on `http://localhost:5000`.

### Seeding the product catalog

The `scripts/source-images/` folder already has all 54 product images copied
in. Just run:

```bash
node scripts/seedProducts.js
```

This creates categories, brands, an admin account (printed to the console —
change that password after your first login), and all 54 products from your
original `data.js` file, mapped onto the real schema.

### Stripe webhook (local development)

Real payment confirmations arrive via webhook, but your laptop isn't reachable
from the internet, so Stripe can't call it directly in dev. Two options:

1. **Recommended for testing**: do nothing extra. The success page calls a
   `verifySession` endpoint that checks payment status directly with Stripe
   the moment the customer lands back on your site — no webhook needed
   locally.
2. **To test the webhook itself**: install the Stripe CLI, run
   `stripe listen --forward-to localhost:5000/api/payments/webhook`, and copy
   the `whsec_...` it prints into `STRIPE_WEBHOOK_SECRET` in `.env`.

In production, set up the webhook in the Stripe Dashboard pointing at
`https://your-domain.com/api/payments/webhook` and use that secret instead.

## 2. Frontend setup

```bash
cd frontend
npm install
npm run dev
```

Runs on `http://localhost:5173` and proxies `/api` and `/uploads` requests to
the backend automatically (see `vite.config.js`) — no extra config needed for
local development.

## 4. Admin & Vendor Dashboards

**Admin Dashboard** (`/admin` in the app, or the "Admin Dashboard" link in the
account menu once logged in):

- Log in with the seeded admin account printed by `seedProducts.js`
  (`admin@store.com` / the password shown in your console — change it after
  first login via Profile → Change Password).
- From there you can manage products, categories, brands, all orders (update
  status), and users.

**Vendor Dashboard** (`/vendor`, or "Vendor Dashboard" in the account menu):

- There's no vendor sign-up flow — every new registration is a regular
  customer. To create a vendor:
  1. Register a normal account (or use an existing one).
  2. Log in as admin, go to **Admin Dashboard → Users**, and change that
     user's role to `vendor`.
  3. Log back in as that user — they'll now see "Vendor Dashboard" in their
     account menu, where they can add/edit/delete their own products and see
     orders that include them.

Admins can also access the Vendor Dashboard themselves.

## 5. Try it out

1. Register a customer account, or log in as the seeded admin.
2. Browse products, add to cart, checkout with **Cash on Delivery** — you
   should get an order confirmation email immediately.
3. Checkout with **Pay Online** using a Stripe test card, e.g. `4242 4242
   4242 4242`, any future expiry, any CVC. You'll be redirected to Stripe's
   hosted checkout, then back to your success page.
4. Use "Forgot your password?" on the login page to test the OTP email flow.

## What was fixed / added on top of your original backend

- `models/reviewModel.js` was missing even though `reviewController.js`
  required it — created it, and now review ratings sync into each product's
  embedded `reviews` array so star ratings display correctly.
- `orderRoutes` and `reviewRoutes` were commented out in `server.js` — enabled.
- Order confirmation emails were built but never actually called — fixed;
  they now fire for COD immediately and for online orders once Stripe
  confirms payment.
- Full Stripe Checkout integration: session creation, webhook handler, and a
  `verifySession` fallback for local dev.
- `scripts/seedProducts.js` replaces the old `bulkUpload.js`, which was
  written for a Cloudinary + different-schema setup that didn't match this
  backend at all.
