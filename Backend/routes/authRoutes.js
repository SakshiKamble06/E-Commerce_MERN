const express = require("express");
const router = express.Router();

const {
    register,
    login,
    getUserInfo,
    changePassword,
    forgotPassword,
    resetPassword
} = require("../controllers/authController");

const authMiddleware = require("../middleware/authMiddleware");
const upload = require("../middleware/upload");


// Register User
router.post(
    "/register",
  upload("profiles").single("profileImage"),
    register
);


// Login User
router.post(
    "/login",
    login
);


// Get Logged-In User Information
router.get(
    "/getUserInfo",
    authMiddleware,
    getUserInfo
);


// Change Password
router.put(
    "/changePassword",
    authMiddleware,
    changePassword
);


// Forgot Password

router.post(
    "/forgotPassword",
    forgotPassword
);

// Reset Password
router.post(
    "/resetPassword",
    resetPassword
);


module.exports = router;