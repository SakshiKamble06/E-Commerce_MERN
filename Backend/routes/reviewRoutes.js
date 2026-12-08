const express = require("express");

const router = express.Router();



const {

    createReview,
    canReviewProduct,
    getProductReviews,
    updateReview,
    deleteReview,
    getAllReviews,
    getRecentReviews

} = require("../controllers/reviewController");



// Middleware

const authMiddleware = require("../middleware/authMiddleware");

const authorizeRoles = require("../middleware/roleMiddleware");


// ================= PUBLIC ROUTES =================




// Get Product Reviews

router.get(

    "/getProductReviews/:productId",

    getProductReviews

);

// Get Recent Reviews (for homepage testimonials)

router.get(

    "/getRecentReviews",

    getRecentReviews

);

// ================= USER ROUTES =================
// Can User Review (verified purchase check)

router.get(

    "/canReview/:productId",

    authMiddleware,

    canReviewProduct

);

// Create Review

router.post(

    "/createReview",

    authMiddleware,

    createReview

);

// Update Review

router.put(

    "/updateReview/:id",

    authMiddleware,

    updateReview

);


// Delete Review (User/Admin)

router.delete(

    "/deleteReview/:id",

    authMiddleware,

    deleteReview

);



// ================= ADMIN ROUTE =================


// Get All Reviews (Admin)

router.get(

    "/getAllReviews",

    authMiddleware,

    authorizeRoles("admin"),

    getAllReviews

);


// Admin Delete Review

router.delete(

    "/admin/deleteReview/:id",

    authMiddleware,

    authorizeRoles("admin"),

    deleteReview

);

module.exports = router;