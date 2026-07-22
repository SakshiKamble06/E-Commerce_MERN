const express=require("express");
const router=express.Router();

const{
    createOrder,
    getMyOrders,
    getOrderById,
    cancelOrder,
    getAllOrders,
    updateOrderStatus,
    getVendorOrders
}=require("../controllers/orderController");

const authMiddleware=require("../middleware/authMiddleware");
const authorizeRoles=require("../middleware/roleMiddleware");


// PLACE ORDER

router.post(
    "/createOrder",
    authMiddleware,
    createOrder
);


// GET LOGGED-IN USER ORDERS

router.get(
    "/getMyOrders",
    authMiddleware,
    getMyOrders
);


// GET ORDER BY ID

router.get(
    "/getOrderById/:ORDER_ID",
    authMiddleware,
    getOrderById
);


// CANCEL ORDER

router.put(
    "/cancelOrder/:ORDER_ID",
    authMiddleware,
    cancelOrder
);


// GET ALL ORDERS (ADMIN)

router.get(
    "/getAllOrders",
    authMiddleware,
    authorizeRoles("admin"),
    getAllOrders
);


// UPDATE ORDER STATUS (ADMIN)

router.put(
    "/updateOrderStatus/:ORDER_ID",
    authMiddleware,
    authorizeRoles("admin"),
    updateOrderStatus
);


// GET VENDOR ORDERS

router.get(
    "/getVendorOrders",
    authMiddleware,
    authorizeRoles("vendor"),
    getVendorOrders
);

module.exports=router;