const express = require("express");

const router = express.Router();

const {
    createBrand,
    getAllBrands,
    getSingleBrand,
    updateBrand,
    deleteBrand

} = require("../controllers/brandController");


// Middleware

const authMiddleware = require("../middleware/authMiddleware");
const authorizeRoles = require("../middleware/roleMiddleware");


// Image Upload Middleware

const upload = require("../middleware/upload");


// ================= PUBLIC ROUTES =================


// Get all brands

router.get( "/getAllBrands", getAllBrands
);



// Get single brand

router.get( "/getBrand/:id", getSingleBrand
);


// ================= ADMIN ROUTES =================


// Create brand

router.post( "/createBrand",authMiddleware,authorizeRoles("admin"),

    upload("brands").single("image"),createBrand
);

// Update brand

router.put("/updateBrand/:id", authMiddleware, authorizeRoles("admin"),

    upload("brands").single("image"), updateBrand

);



// Delete brand

router.delete("/deleteBrand/:id", authMiddleware, authorizeRoles("admin"),
 deleteBrand

);

module.exports = router;