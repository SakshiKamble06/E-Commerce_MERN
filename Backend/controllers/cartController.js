const Cart=require("../models/cartModel");
const Product=require("../models/productModel");


// ADD PRODUCT TO CART

const addToCart=async(req,res)=>{
    try{

        const {
            product_id,
            quantity
        }=req.body;


        if(!product_id||!quantity||quantity<1){
            return res.status(400).json({
                success:false,
                message:"Invalid product or quantity"
            });
        }


        const product=await Product.findById(product_id);


        if(!product){
            return res.status(404).json({
                success:false,
                message:"Product not found"
            });
        }


        if(!product.isAvailable){
            return res.status(400).json({
                success:false,
                message:"Product is not available"
            });
        }


        if(quantity>product.quantity){
            return res.status(400).json({
                success:false,
                message:"Quantity exceeds available stock"
            });
        }


        let cart=await Cart.findOne({
            user_id:req.user.id
        });


        if(!cart){

            cart=await Cart.create({

                user_id:req.user.id,

                products:[
                    {
                        product_id,
                        quantity
                    }
                ]

            });

        }
        else{


            const existingProduct=cart.products.find(
                item=>item.product_id.toString()===product_id
            );


            if(existingProduct){

                existingProduct.quantity+=quantity;


                if(existingProduct.quantity>product.quantity){

                    return res.status(400).json({
                        success:false,
                        message:"Quantity exceeds stock"
                    });

                }

            }
            else{

                cart.products.push({
                    product_id,
                    quantity
                });

            }


            await cart.save();

        }


        await cart.populate("products.product_id");


        res.status(200).json({
            success:true,
            message:"Product added to cart",
            cart
        });


    }catch(error){

        res.status(500).json({
            success:false,
            message:error.message
        });

    }
};



// GET CART

const getCart=async(req,res)=>{
    try{

        const cart=await Cart.findOne({
            user_id:req.user.id
        })
        .populate(
            "products.product_id"
        );


        if(!cart){

            return res.status(200).json({
                success:true,
                cart:{
                    products:[]
                }
            });

        }


        res.status(200).json({
            success:true,
            cart
        });


    }catch(error){

        res.status(500).json({
            success:false,
            message:error.message
        });

    }
};



// INCREASE QUANTITY

const increaseQuantity=async(req,res)=>{
    try{

        const cart=await Cart.findOne({
            user_id:req.user.id
        });


        if(!cart){
            return res.status(404).json({
                success:false,
                message:"Cart not found"
            });
        }


        const item=cart.products.find(
            product=>
            product.product_id.toString()===req.params.PRODUCT_ID
        );


        if(!item){

            return res.status(404).json({
                success:false,
                message:"Product not found in cart"
            });

        }


        const product=await Product.findById(
            req.params.PRODUCT_ID
        );


        if(item.quantity+1>product.quantity){

            return res.status(400).json({
                success:false,
                message:"Stock limit reached"
            });

        }


        item.quantity++;

        await cart.save();

        await cart.populate("products.product_id");


        res.status(200).json({
            success:true,
            message:"Quantity increased",
            cart
        });


    }catch(error){

        res.status(500).json({
            success:false,
            message:error.message
        });

    }
};



// DECREASE QUANTITY

const decreaseQuantity=async(req,res)=>{
    try{

        const cart=await Cart.findOne({
            user_id:req.user.id
        });


        if(!cart){
            return res.status(404).json({
                success:false,
                message:"Cart not found"
            });
        }


        const item=cart.products.find(
            product=>
            product.product_id.toString()===req.params.PRODUCT_ID
        );


        if(!item){

            return res.status(404).json({
                success:false,
                message:"Product not found in cart"
            });

        }


        if(item.quantity<=1){

            return res.status(400).json({
                success:false,
                message:"Quantity cannot be less than 1"
            });

        }


        item.quantity--;


        await cart.save();

        await cart.populate("products.product_id");


        res.status(200).json({
            success:true,
            message:"Quantity decreased",
            cart
        });


    }catch(error){

        res.status(500).json({
            success:false,
            message:error.message
        });

    }
};



// UPDATE QUANTITY

const updateQuantity=async(req,res)=>{
    try{

        const {
            quantity
        }=req.body;


        if(quantity<1){

            return res.status(400).json({
                success:false,
                message:"Quantity must be at least 1"
            });

        }


        const product=await Product.findById(
            req.params.PRODUCT_ID
        );


        if(!product){

            return res.status(404).json({
                success:false,
                message:"Product not found"
            });

        }


        if(quantity>product.quantity){

            return res.status(400).json({
                success:false,
                message:"Quantity exceeds stock"
            });

        }


        const cart=await Cart.findOne({
            user_id:req.user.id
        });


        if(!cart){
            return res.status(404).json({
                success:false,
                message:"Cart not found"
            });
        }


        const item=cart.products.find(
            product=>
            product.product_id.toString()===req.params.PRODUCT_ID
        );


        if(!item){

            return res.status(404).json({
                success:false,
                message:"Product not found in cart"
            });

        }


        item.quantity=quantity;


        await cart.save();

        await cart.populate("products.product_id");


        res.status(200).json({
            success:true,
            message:"Quantity updated",
            cart
        });


    }catch(error){

        res.status(500).json({
            success:false,
            message:error.message
        });

    }
};



// REMOVE PRODUCT FROM CART

const removeProduct=async(req,res)=>{
    try{

        const cart=await Cart.findOne({
            user_id:req.user.id
        });


        if(!cart){
            return res.status(404).json({
                success:false,
                message:"Cart not found"
            });
        }


        cart.products=
        cart.products.filter(
            item=>
            item.product_id.toString()!==req.params.PRODUCT_ID
        );


        await cart.save();

        await cart.populate("products.product_id");


        res.status(200).json({
            success:true,
            message:"Product removed from cart",
            cart
        });


    }catch(error){

        res.status(500).json({
            success:false,
            message:error.message
        });

    }
};



// CLEAR CART

const clearCart=async(req,res)=>{
    try{

        const cart=await Cart.findOne({
            user_id:req.user.id
        });


        if(!cart){
            return res.status(200).json({
                success:true,
                message:"Cart already empty",
                cart:{ products:[] }
            });
        }


        cart.products=[];


        await cart.save();


        res.status(200).json({
            success:true,
            message:"Cart cleared successfully",
            cart
        });


    }catch(error){

        res.status(500).json({
            success:false,
            message:error.message
        });

    }
};



module.exports={
    addToCart,
    getCart,
    increaseQuantity,
    decreaseQuantity,
    updateQuantity,
    removeProduct,
    clearCart
};