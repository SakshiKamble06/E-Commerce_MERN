const Stripe = require("stripe");

require("dotenv").config();

if (!process.env.STRIPE_SECRET_KEY) {
  console.warn(
    "[stripe] STRIPE_SECRET_KEY is not set in .env — online payments will fail until you add it."
  );
}

const stripe = new Stripe(process.env.STRIPE_SECRET_KEY || "sk_test_placeholder");

module.exports = stripe;
