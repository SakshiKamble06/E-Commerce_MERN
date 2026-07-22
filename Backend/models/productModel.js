const mongoose = require("mongoose");

// ================= Review Schema =================

const reviewSchema = new mongoose.Schema(
  {
    user_id: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },

    rating: {
      type: Number,
      required: true,
      min: 1,
      max: 5,
    },

    comment: {
      type: String,
      required: true,
      trim: true,
    },
  },
  {
    timestamps: true,
  }
);

// ================= Product Schema =================

const productSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: [true, "Product name is required"],
      unique: true,
      trim: true,
    },

    description: {
      type: String,
      required: [true, "Description is required"],
      trim: true,
    },

    category_id: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Category",
      required: true,
    },

    brand_id: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Brand",
      required: true,
    },

    price: {
      type: Number,
      required: true,
      min: [1, "Price must be greater than zero"],
    },

    discount: {
      type: Number,
      default: 0,
      min: 0,
      max: 100,
    },

    quantity: {
      type: Number,
      required: true,
      min: [0, "Quantity cannot be negative"],
    },

    mainImage: {
      type: String,
      required: [true, "Main image is required"],
    },

    productImages: [
      {
        type: String,
      },
    ],

    isAvailable: {
      type: Boolean,
      default: true,
    },

    isFeatured: {
      type: Boolean,
      default: false,
    },

    createdBy: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },

    updatedBy: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },

    reviews: [reviewSchema],
  },
  {
    timestamps: true,
    toJSON: { virtuals: true },
    toObject: { virtuals: true },
  }
);


// ================= Virtual Final Price =================

productSchema.virtual("finalPrice").get(function () {
  return this.price - (this.price * this.discount) / 100;
});

// ================= Virtual Average Rating =================

productSchema.virtual("averageRating").get(function () {
  if (this.reviews.length === 0) return 0;

  const totalRating = this.reviews.reduce(
    (sum, review) => sum + review.rating,
    0
  );

  return Number((totalRating / this.reviews.length).toFixed(1));
});

// ================= Total Reviews =================

productSchema.virtual("totalReviews").get(function () {
  return this.reviews.length;
});

// ================= Auto Availability =================

productSchema.pre("save", function () {
    this.isAvailable = this.quantity > 0;
});
module.exports = mongoose.model("Product", productSchema);