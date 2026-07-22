const express = require("express");
const router = express.Router();

const {
    getAllUsers,
    getUserById,
    updateProfile,
    uploadProfileImage,
    updateRole,
    updateStatus,
    deleteUser
} = require("../controllers/userController");

const authMiddleware = require("../middleware/authMiddleware");
const authorizeRoles = require("../middleware/roleMiddleware");
const upload = require("../middleware/upload");


// Get All Users (Admin)
router.get(
    "/getAllUsers",
    authMiddleware,
    authorizeRoles("admin"),
    getAllUsers
);


// Get User By ID (Admin)
router.get(
    "/getUserById/:USER_ID",
    authMiddleware,
    authorizeRoles("admin"),
    getUserById
);


// Update Profile (User)
router.put(
    "/updateProfile",
    authMiddleware,
    updateProfile
);


// Upload Profile Image (User)
router.put(
    "/uploadProfileImage",
    authMiddleware,
    upload("profiles").single("profileImage"),
    uploadProfileImage
);


// Update User Role (Admin)
router.put(
    "/updateRole/:USER_ID",
    authMiddleware,
    authorizeRoles("admin"),
    updateRole
);


// Activate / Deactivate User (Admin)
router.put(
    "/updateStatus/:USER_ID",
    authMiddleware,
    authorizeRoles("admin"),
    updateStatus
);


// Delete User (Admin)
router.delete(
    "/deleteUser/:USER_ID",
    authMiddleware,
    authorizeRoles("admin"),
    deleteUser
);


module.exports = router;