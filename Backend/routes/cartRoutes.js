const express=require("express");
const router=express.Router();

const {
    addToCart,
    getCart,
    increaseQuantity,
    decreaseQuantity,
    updateQuantity,
    removeProduct,
    clearCart
}=require("../controllers/cartController");

const authMiddleware=require("../middleware/authMiddleware");
const authorizeRoles=require("../middleware/roleMiddleware");



// ADD PRODUCT TO CART

router.post(
    "/addToCart",
    authMiddleware,
    authorizeRoles("customer"),
    addToCart
);



// GET LOGGED-IN USER CART

router.get(
    "/getCart",
    authMiddleware,
    authorizeRoles("customer"),
    getCart
);



// INCREASE PRODUCT QUANTITY

router.put(
    "/increaseQuantity/:PRODUCT_ID",
    authMiddleware,
    authorizeRoles("customer"),
    increaseQuantity
);



// DECREASE PRODUCT QUANTITY

router.put(
    "/decreaseQuantity/:PRODUCT_ID",
    authMiddleware,
    authorizeRoles("customer"),
    decreaseQuantity
);



// UPDATE PRODUCT QUANTITY

router.put(
    "/updateQuantity/:PRODUCT_ID",
    authMiddleware,
    authorizeRoles("customer"),
    updateQuantity
);



// REMOVE PRODUCT FROM CART

router.delete(
    "/removeProduct/:PRODUCT_ID",
    authMiddleware,
    authorizeRoles("customer"),
    removeProduct
);



// CLEAR CART

router.delete(
    "/clearCart",
    authMiddleware,
    authorizeRoles("customer"),
    clearCart
);


module.exports=router;