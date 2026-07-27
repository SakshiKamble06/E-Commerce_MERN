const express = require("express");
const router = express.Router();

const {
  createCheckoutSession,
  verifySession,
} = require("../controllers/paymentController");

const authMiddleware = require("../middleware/authMiddleware");

// NOTE: the raw-body webhook route (/api/payments/webhook) is registered
// directly in server.js, BEFORE express.json(), since Stripe needs the
// raw request body to verify the signature. It is intentionally not here.

// CREATE CHECKOUT SESSION (logged-in user)
router.post("/createCheckoutSession", authMiddleware, createCheckoutSession);

// VERIFY SESSION (manual fallback for local dev without `stripe listen`)
router.get("/verifySession/:sessionId", authMiddleware, verifySession);

module.exports = router;
