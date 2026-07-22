const mongoose = require("mongoose");

const cartItemSchema = new mongoose.Schema(
  {
    product_id: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Product",
      required: true,
    },

    quantity: {
      type: Number,
      required: true,
      min: [1, "Quantity must be at least 1"],
      default: 1,
    },
  },
  {
    _id: false,
  }
);

const cartSchema = new mongoose.Schema(
  {
    user_id: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
      unique: true, // One active cart per user
    },

    products: [cartItemSchema],
  },
  {
    timestamps: true,
    toJSON: { virtuals: true },
    toObject: { virtuals: true },
  }
);

// ===============================
// Virtual Total Products
// ===============================

cartSchema.virtual("totalProducts").get(function () {
  return this.products.length;
});

// ===============================
// Virtual Total Quantity
// ===============================

cartSchema.virtual("totalQuantity").get(function () {
  return this.products.reduce((total, item) => total + item.quantity, 0);
});

module.exports = mongoose.model("Cart", cartSchema);