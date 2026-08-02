const express=require("express");
const router=express.Router();

const {
    createCategory,
    getAllCategories,
    getActiveCategories,
    getCategoryById,
    updateCategory,
    deleteCategory,
    updateCategoryStatus
}=require("../controllers/categoryController");

const authMiddleware=require("../middleware/authMiddleware");
const authorizeRoles=require("../middleware/roleMiddleware");
const upload=require("../middleware/upload");



// CREATE CATEGORY
// Admin Only

router.post(
    "/createCategory",
    authMiddleware,
    authorizeRoles("admin"),
    upload("categories").fields([
        { name: "image", maxCount: 1 },
        { name: "images", maxCount: 6 },
    ]),
    createCategory
);



// GET ALL CATEGORIES

router.get(
    "/getAllCategories",
    getAllCategories
);



// GET ACTIVE CATEGORIES

router.get(
    "/getActiveCategories",
    getActiveCategories
);



// GET CATEGORY BY ID

router.get(
    "/getCategoryById/:CATEGORY_ID",
    getCategoryById
);



// UPDATE CATEGORY
// Admin Only

router.put(
    "/updateCategory/:CATEGORY_ID",
    authMiddleware,
    authorizeRoles("admin"),
    upload("categories").fields([
        { name: "categoryImage", maxCount: 1 },
        { name: "images", maxCount: 6 },
    ]),
    updateCategory
);



// DELETE CATEGORY
// Admin Only

router.delete(
    "/deleteCategory/:CATEGORY_ID",
    authMiddleware,
    authorizeRoles("admin"),
    deleteCategory
);



// UPDATE CATEGORY STATUS
// Admin Only

router.put(
    "/updateCategoryStatus/:CATEGORY_ID",
    authMiddleware,
    authorizeRoles("admin"),
    updateCategoryStatus
);


module.exports=router;