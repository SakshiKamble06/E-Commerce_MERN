const express=require("express");
const router=express.Router();

const {
    createProduct,
    getAllProducts,
    getProductById,
    updateProduct,
    deleteProduct,
    getProductsByCategory,
    getProductsByBrand,
    getProductsByVendor,
    getMyProducts,
    getFeaturedProducts,
    getLatestProducts,
    getTopRatedProducts,
    searchProduct
}=require("../controllers/productController");

const authMiddleware=require("../middleware/authMiddleware");
const authorizeRoles=require("../middleware/roleMiddleware");
const upload=require("../middleware/upload");


// CREATE PRODUCT
// Admin + Vendor

router.post(
"/createProduct",
authMiddleware,
authorizeRoles("admin","vendor"),
upload("products").fields([
{name:"mainImage",maxCount:1},
{name:"productImages",maxCount:10}
]),
createProduct
);



// GET ALL PRODUCTS

router.get(
    "/getAllProducts",
    getAllProducts
);



// GET PRODUCT BY ID

router.get(
    "/getProductById/:PRODUCT_ID",
    getProductById
);



// UPDATE PRODUCT
// Admin + Vendor Owner

router.put(
"/updateProduct/:PRODUCT_ID",
authMiddleware,
authorizeRoles("admin","vendor"),
upload("products").fields([
{name:"mainImage",maxCount:1},
{name:"productImages",maxCount:10}
]),
updateProduct
);


// DELETE PRODUCT
// Admin + Vendor Owner

router.delete(
    "/deleteProduct/:PRODUCT_ID",
    authMiddleware,
    authorizeRoles("admin","vendor"),
    deleteProduct
);



// GET PRODUCTS BY CATEGORY

router.get(
    "/getProductsByCategory/:CATEGORY_ID",
    getProductsByCategory
);



// GET PRODUCTS BY BRAND

router.get(
    "/getProductsByBrand/:BRAND_ID",
    getProductsByBrand
);



// GET PRODUCTS BY VENDOR

router.get(
    "/getProductsByVendor/:VENDOR_ID",
    getProductsByVendor
);



// GET LOGGED-IN VENDOR PRODUCTS

router.get(
    "/getMyProducts",
    authMiddleware,
    authorizeRoles("vendor"),
    getMyProducts
);



// FEATURED PRODUCTS

router.get(
    "/getFeaturedProducts",
    getFeaturedProducts
);



// LATEST PRODUCTS

router.get(
    "/getLatestProducts",
    getLatestProducts
);



// TOP RATED PRODUCTS

router.get(
    "/getTopRatedProducts",
    getTopRatedProducts
);



// SEARCH PRODUCTS

router.get(
    "/search",
    searchProduct
);



module.exports=router;