const Order=require("../models/orderModel");
const Cart=require("../models/cartModel");
const Product=require("../models/productModel");
const mongoose=require("mongoose");
const {
    sendOrderConfirmationEmail,
    sendOrderStatusEmail
}=require("../services/emailService");

// PLACE ORDER

const createOrder=async(req,res)=>{
    try{

        const {
            shippingAddress,
            paymentMethod
        }=req.body;


        const cart=await Cart.findOne({
            user_id:req.user.id
        })
        .populate("products.product_id");


        if(!cart||cart.products.length===0){
            return res.status(400).json({
                success:false,
                message:"Cart is empty"
            });
        }


        let subtotal=0;
        let discountAmount=0;


        const orderProducts=[];


        for(const item of cart.products){

            const product=item.product_id;


            if(!product){

                return res.status(404).json({
                    success:false,
                    message:"Product not found"
                });

            }


            if(product.quantity<item.quantity){

                return res.status(400).json({
                    success:false,
                    message:`${product.name} stock unavailable`
                });

            }


            const finalPrice=
            product.price-
            (product.price*product.discount)/100;


            subtotal+=product.price*item.quantity;


            discountAmount+=
            (product.price-finalPrice)*item.quantity;



            orderProducts.push({

                product_id:product._id,

                vendor_id:product.createdBy,

                productName:product.name,

                productImage:product.mainImage,

                quantity:item.quantity,

                price:product.price,

                discount:product.discount,

                finalPrice:finalPrice

            });


            product.quantity-=item.quantity;


            await product.save();

        }



        const deliveryCharge=0;


        const totalAmount=
        subtotal-discountAmount+deliveryCharge;



        const order=await Order.create({

            user_id:req.user.id,

            products:orderProducts,

            shippingAddress,

            subtotal,

            discountAmount,

            deliveryCharge,

            totalAmount,

            paymentMethod

        });



        await Cart.findOneAndUpdate(

            {
                user_id:req.user.id
            },

            {
                products:[]
            }

        );


        // For Cash on Delivery, the order is confirmed right away, so email now.
        // For online payment, the confirmation email is sent after Stripe
        // confirms payment (see paymentController.markOrderPaid).
        if(paymentMethod==="cash_on_delivery"){

            const user=await require("../models/userModel").findById(req.user.id);

            if(user){
                await sendOrderConfirmationEmail(user,order);
            }

        }


        res.status(201).json({
            success:true,
            message:"Order placed successfully",
            order
        });



    }catch(error){

        res.status(500).json({
            success:false,
            message:error.message
        });

    }
};



// GET MY ORDERS

const getMyOrders=async(req,res)=>{
    try{

        const orders=await Order.find({

            user_id:req.user.id

        })
        .sort({
            createdAt:-1
        });


        res.status(200).json({
            success:true,
            count:orders.length,
            orders
        });


    }catch(error){

        res.status(500).json({
            success:false,
            message:error.message
        });

    }
};



// GET ORDER BY ID

const getOrderById=async(req,res)=>{
    try{

        const order=await Order.findById(
            req.params.ORDER_ID
        )
        .populate(
            "user_id",
            "name email contactNumber"
        );


        if(!order){

            return res.status(404).json({
                success:false,
                message:"Order not found"
            });

        }


        res.status(200).json({
            success:true,
            order
        });


    }catch(error){

        res.status(500).json({
            success:false,
            message:error.message
        });

    }
};



// CANCEL ORDER

const cancelOrder=async(req,res)=>{
    try{

        const order=await Order.findById(
            req.params.ORDER_ID
        );


        if(!order){

            return res.status(404).json({
                success:false,
                message:"Order not found"
            });

        }


        if(order.user_id.toString()!==req.user.id){

            return res.status(403).json({
                success:false,
                message:"Access denied"
            });

        }



        if(
            order.orderStatus==="delivered"||
            order.orderStatus==="cancelled"
        ){

            return res.status(400).json({
                success:false,
                message:"Order cannot be cancelled"
            });

        }



        order.orderStatus="cancelled";

        order.cancelledAt=new Date();


        await order.save();



        res.status(200).json({
            success:true,
            message:"Order cancelled successfully",
            order
        });


    }catch(error){

        res.status(500).json({
            success:false,
            message:error.message
        });

    }
};



// GET ALL ORDERS

const getAllOrders=async(req,res)=>{
    try{

        const orders=await Order.find()
        .populate(
            "user_id",
            "name email"
        )
        .sort({
            createdAt:-1
        });


        res.status(200).json({
            success:true,
            count:orders.length,
            orders
        });


    }catch(error){

        res.status(500).json({
            success:false,
            message:error.message
        });

    }
};



// UPDATE ORDER STATUS

const updateOrderStatus=async(req,res)=>{
    try{

        const {
            orderStatus
        }=req.body;


        const order=await Order.findByIdAndUpdate(

            req.params.ORDER_ID,

            {
                orderStatus
            },

            {
                new:true
            }

        );



        if(!order){

            return res.status(404).json({
                success:false,
                message:"Order not found"
            });

        }



        if(orderStatus==="delivered"){

            order.deliveredAt=new Date();

            await order.save();

        }



        res.status(200).json({
            success:true,
            message:"Order status updated successfully",
            order
        });


    }catch(error){

        res.status(500).json({
            success:false,
            message:error.message
        });

    }
};



// CREATE ORDER (VENDOR - manual/offline order for own products)

const createVendorOrder=async(req,res)=>{
    try{

        const {
            items,
            customerName,
            customerContact,
            shippingAddress,
            paymentMethod
        }=req.body;


        if(!items||!Array.isArray(items)||items.length===0){

            return res.status(400).json({
                success:false,
                message:"At least one product item is required"
            });

        }


        if(!customerName||!customerContact){

            return res.status(400).json({
                success:false,
                message:"Customer name and contact number are required"
            });

        }


        let subtotal=0;
        let discountAmount=0;

        const orderProducts=[];


        for(const item of items){

            if(!mongoose.Types.ObjectId.isValid(item.productId)){

                return res.status(400).json({
                    success:false,
                    message:"Invalid product selected"
                });

            }


            const product=await Product.findById(item.productId);


            if(!product){

                return res.status(404).json({
                    success:false,
                    message:"Product not found"
                });

            }


            if(product.createdBy.toString()!==req.user.id){

                return res.status(403).json({
                    success:false,
                    message:`You can only order your own products (${product.name})`
                });

            }


            const quantity=Number(item.quantity)||1;


            if(product.quantity<quantity){

                return res.status(400).json({
                    success:false,
                    message:`${product.name} stock unavailable`
                });

            }


            const finalPrice=
            product.price-
            (product.price*product.discount)/100;


            subtotal+=product.price*quantity;

            discountAmount+=
            (product.price-finalPrice)*quantity;


            orderProducts.push({

                product_id:product._id,

                vendor_id:product.createdBy,

                productName:product.name,

                productImage:product.mainImage,

                quantity,

                price:product.price,

                discount:product.discount,

                finalPrice:finalPrice

            });


            product.quantity-=quantity;

            await product.save();

        }


        const deliveryCharge=0;

        const totalAmount=
        subtotal-discountAmount+deliveryCharge;


        const order=await Order.create({

            user_id:req.user.id,

            products:orderProducts,

            shippingAddress:{
                name:customerName,
                contactNumber:customerContact,
                houseNumber:shippingAddress?.houseNumber||"N/A",
                area:shippingAddress?.area||"N/A",
                city:shippingAddress?.city||"N/A",
                state:shippingAddress?.state||"N/A",
                country:shippingAddress?.country||"India",
                pincode:shippingAddress?.pincode||"000000"
            },

            subtotal,

            discountAmount,

            deliveryCharge,

            totalAmount,

            paymentMethod:paymentMethod||"cash_on_delivery"

        });


        res.status(201).json({
            success:true,
            message:"Order created successfully",
            order
        });


    }catch(error){

        res.status(500).json({
            success:false,
            message:error.message
        });

    }
};



// GET VENDOR ORDERS

const getVendorOrders=async(req,res)=>{
    try{

        const orders=await Order.find({

            "products.vendor_id":req.user.id

        })
        .sort({
            createdAt:-1
        });



        res.status(200).json({
            success:true,
            count:orders.length,
            orders
        });


    }catch(error){

        res.status(500).json({
            success:false,
            message:error.message
        });

    }
};



module.exports={
   createOrder,
    getMyOrders,
    getOrderById,
    cancelOrder,
    getAllOrders,
    updateOrderStatus,
    getVendorOrders,
    createVendorOrder
};