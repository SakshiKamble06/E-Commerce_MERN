const stripe = require("../config/stripe");
const Order = require("../models/orderModel");
const User = require("../models/userModel");
const { sendOrderConfirmationEmail } = require("../services/emailService");

// ================= CREATE CHECKOUT SESSION =================
// Body: { orderId }
// Order must already exist (created via /api/orders/createOrder with
// paymentMethod = "online") with paymentStatus = "pending".

const createCheckoutSession = async (req, res) => {
  try {
    const { orderId } = req.body;

    if (!orderId) {
      return res.status(400).json({
        success: false,
        message: "orderId is required",
      });
    }

    const order = await Order.findById(orderId);

    if (!order) {
      return res.status(404).json({
        success: false,
        message: "Order not found",
      });
    }

    if (order.user_id.toString() !== req.user.id) {
      return res.status(403).json({
        success: false,
        message: "Access denied",
      });
    }

    if (order.paymentMethod !== "online") {
      return res.status(400).json({
        success: false,
        message: "This order is not set up for online payment",
      });
    }

    if (order.paymentStatus === "paid") {
      return res.status(400).json({
        success: false,
        message: "Order is already paid",
      });
    }

    const line_items = order.products.map((item) => ({
      price_data: {
        currency: "inr",
        product_data: {
          name: item.productName,
          images: item.productImage
            ? [`${process.env.SERVER_URL || "http://localhost:5000"}${item.productImage}`]
            : [],
        },
        // Stripe expects the smallest currency unit (paise for INR)
        unit_amount: Math.round(item.finalPrice * 100),
      },
      quantity: item.quantity,
    }));

    if (order.deliveryCharge > 0) {
      line_items.push({
        price_data: {
          currency: "inr",
          product_data: { name: "Delivery Charge" },
          unit_amount: Math.round(order.deliveryCharge * 100),
        },
        quantity: 1,
      });
    }

    const session = await stripe.checkout.sessions.create({
      mode: "payment",
      payment_method_types: ["card"],
      line_items,
      customer_email: req.user.email,
      success_url: `${process.env.CLIENT_URL || "http://localhost:5173"}/order-success?session_id={CHECKOUT_SESSION_ID}&orderId=${order._id}`,
      cancel_url: `${process.env.CLIENT_URL || "http://localhost:5173"}/checkout?orderId=${order._id}&cancelled=true`,
      metadata: {
        orderId: order._id.toString(),
        userId: req.user.id,
      },
    });

    order.stripeSessionId = session.id;
    await order.save();

    res.status(200).json({
      success: true,
      url: session.url,
      sessionId: session.id,
    });
  } catch (error) {
    console.log(error);
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

// ================= STRIPE WEBHOOK =================
// Requires express.raw() body parsing — mounted before express.json()
// in server.js. Set STRIPE_WEBHOOK_SECRET from `stripe listen` (local)
// or the Stripe Dashboard (production).

const stripeWebhook = async (req, res) => {
  const sig = req.headers["stripe-signature"];

  let event;

  try {
    event = stripe.webhooks.constructEvent(
      req.body,
      sig,
      process.env.STRIPE_WEBHOOK_SECRET
    );
  } catch (error) {
    console.log("Webhook signature verification failed:", error.message);
    return res.status(400).send(`Webhook Error: ${error.message}`);
  }

  if (event.type === "checkout.session.completed") {
    const session = event.data.object;

    await markOrderPaid(session);
  }

  res.status(200).json({ received: true });
};

// ================= VERIFY SESSION (manual fallback for local dev) =================
// Frontend calls this on the success page. Useful when you haven't set
// up `stripe listen` locally, since webhooks can't reach localhost
// without it. In production, rely on the webhook above.

const verifySession = async (req, res) => {
  try {
    const { sessionId } = req.params;

    const session = await stripe.checkout.sessions.retrieve(sessionId);

    if (session.payment_status === "paid") {
      await markOrderPaid(session);
    }

    const order = await Order.findOne({ stripeSessionId: sessionId });

    res.status(200).json({
      success: true,
      paymentStatus: session.payment_status,
      order,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

// ================= SHARED HELPER =================

const markOrderPaid = async (session) => {
  const order = await Order.findOne({ stripeSessionId: session.id });

  if (!order) return;

  if (order.paymentStatus !== "paid") {
    order.paymentStatus = "paid";
    order.stripePaymentIntentId = session.payment_intent;
    order.orderStatus = "confirmed";
    await order.save();

    const user = await User.findById(order.user_id);
    if (user) {
      await sendOrderConfirmationEmail(user, order);
    }
  }
};

module.exports = {
  createCheckoutSession,
  stripeWebhook,
  verifySession,
};
