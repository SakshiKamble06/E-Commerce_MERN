const nodemailer = require("nodemailer");

// Create Transporter

const transporter = nodemailer.createTransport({
  service: "gmail",

  auth: {
    user: process.env.EMAIL_USER,
    pass: process.env.EMAIL_PASS,
  },
});

// Common Send Email Function

const sendEmail = async (to, subject, html) => {
  try {
    await transporter.sendMail({
      from: `"PureGlow" <${process.env.EMAIL_USER}>`,

      to,

      subject,

      html,
    });

    console.log("Email Sent Successfully");
  } catch (error) {
    console.log("Email sending failed:", error.message);

    // Re-throw so callers (like forgotPassword) know the email
    // actually failed instead of silently reporting success.
    throw error;
  }
};

// ==============================
// Registration Welcome Email
// ==============================

const sendWelcomeEmail = async (user) => {
  const html = `

    <h2>Welcome ${user.name} 🎉</h2>

    <p>Your account has been created successfully.</p>

    <p>
    Thank you for joining PureGlow.
    </p>

    <p>
    Happy Shopping 😊
    </p>

    `;

  await sendEmail(
    user.email,

    "Welcome To PureGlow",

    html,
  );
};

// ==============================
// Password Reset Email
// ==============================

const sendPasswordResetEmail = async (user, otp) => {
  const html = `

    <h2>PureGlow - Password Reset Request</h2>

    <p>Hello ${user.name},</p>

    <p>Your PureGlow password reset OTP is:</p>


    <h1>${otp}</h1>


    <p>
    This OTP is valid for 10 minutes.
    </p>

    <p>
    If you didn't request this, you can safely ignore this email.
    </p>

    `;

  await sendEmail(
    user.email,

    "PureGlow - Password Reset OTP",

    html,
  );
};

// ==============================
// Order Confirmation Email
// ==============================

const sendOrderConfirmationEmail = async (user, order) => {
  let productList = "";

  order.products.forEach((product) => {
    productList += `

        <p>
        Product:
        ${product.productName}
        <br>

        Quantity:
        ${product.quantity}

        <br>

        Price:
        ₹${product.finalPrice}

        </p>

        `;
  });

  const html = `

    <h2>PureGlow - Order Confirmed Successfully 🎉</h2>


    <p>
    Hello ${user.name}
    </p>


    <p>
    Your order with PureGlow has been placed successfully.
    </p>


    <h3>Order Details</h3>


    ${productList}


    <h3>
    Total Amount:
    ₹${order.totalAmount}
    </h3>


    <p>
    Payment Method:
    ${order.paymentMethod}
    </p>


    <p>
    Thank you for shopping with PureGlow.
    </p>

    `;

  await sendEmail(
    user.email,

    "PureGlow - Order Confirmation",

    html,
  );
};

// ==============================
// Order Status Email
// ==============================

const sendOrderStatusEmail = async (user, order) => {
  const html = `

    <h2>
    PureGlow - Order Status Updated
    </h2>


    <p>
    Hello ${user.name}
    </p>


    <p>
    Your order status has been changed.
    </p>


    <h3>
    Current Status:
    ${order.orderStatus}
    </h3>


    <p>
    Order ID:
    ${order._id}
    </p>


    <p>
    Thank you for shopping with PureGlow.
    </p>


    `;

  await sendEmail(
    user.email,

    `PureGlow - Order ${order.orderStatus}`,

    html,
  );
};

module.exports = {
  sendEmail,

  sendWelcomeEmail,

  sendPasswordResetEmail,

  sendOrderConfirmationEmail,

  sendOrderStatusEmail,
};
