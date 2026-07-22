const Product=require("../models/productModel");
const Category=require("../models/categoryModel");
const Brand=require("../models/brandModel");


// CREATE PRODUCT

const createProduct=async(req,res)=>{
    try{
      console.log(req.body);
        console.log(req.files);
        const {
            name,
            description,
            category_id,
            brand_id,
            price,
            discount,
            quantity
        }=req.body;


        if(!name||!description||!category_id||!brand_id||!price||!quantity){
            return res.status(400).json({
                success:false,
                message:"Required fields missing"
            });
        }


        const mainImage=req.files?.mainImage
        ? `/uploads/products/${req.files.mainImage[0].filename}`
        :"";


        const productImages=req.files?.productImages
        ? req.files.productImages.map(
            file=>`/uploads/products/${file.filename}`
        )
        :[];


        const product=await Product.create({

            name,
            description,
            category_id,
            brand_id,
            price,
            discount,
            quantity,
            mainImage,
            productImages,
            createdBy:req.user.id,
            updatedBy:req.user.id

        });


        res.status(201).json({
            success:true,
            message:"Product created successfully",
            product
        });


    }catch(error){
    console.log(error.stack);

    res.status(500).json({
        success:false,
        message:error.message
    });
}
};



// GET ALL PRODUCTS WITH PAGINATION

const getAllProducts=async(req,res)=>{
    try{

        const page=Number(req.query.page)||1;
        const limit=Number(req.query.limit)||10;

        const skip=(page-1)*limit;


        const products=await Product.find()
        .populate("category_id","categoryName")
        .populate("brand_id","brandName")
        .populate("createdBy","name email")
        .skip(skip)
        .limit(limit)
        .sort({
            createdAt:-1
        });


        const total=await Product.countDocuments();


        res.status(200).json({
            success:true,
            page,
            totalPages:Math.ceil(total/limit),
            count:products.length,
            products
        });


    }catch(error){

        res.status(500).json({
            success:false,
            message:error.message
        });

    }
};



// GET PRODUCT BY ID

const getProductById=async(req,res)=>{
    try{

        const product=await Product.findById(
            req.params.PRODUCT_ID
        )
        .populate("category_id")
        .populate("brand_id")
        .populate("createdBy","name email");


        if(!product){
            return res.status(404).json({
                success:false,
                message:"Product not found"
            });
        }


        res.status(200).json({
            success:true,
            product
        });


    }catch(error){

        res.status(500).json({
            success:false,
            message:error.message
        });

    }
};



// UPDATE PRODUCT

const updateProduct=async(req,res)=>{
    try{

        const product=await Product.findById(
            req.params.PRODUCT_ID
        );


        if(!product){
            return res.status(404).json({
                success:false,
                message:"Product not found"
            });
        }


        if(
            req.user.role!=="admin" &&
            product.createdBy.toString()!==req.user.id
        ){
            return res.status(403).json({
                success:false,
                message:"Access denied"
            });
        }


        const updateData={
            ...req.body,
            updatedBy:req.user.id
        };


        if(req.files?.mainImage){

            updateData.mainImage=
            `/uploads/products/${req.files.mainImage[0].filename}`;

        }


        if(req.files?.productImages){

            updateData.productImages=
            req.files.productImages.map(
                file=>`/uploads/products/${file.filename}`
            );

        }


        const updatedProduct=await Product.findByIdAndUpdate(
            req.params.PRODUCT_ID,
            updateData,
            {
                new:true,
                runValidators:true
            }
        );


        res.status(200).json({
            success:true,
            message:"Product updated successfully",
            product:updatedProduct
        });


    }catch(error){

        res.status(500).json({
            success:false,
            message:error.message
        });

    }
};



// DELETE PRODUCT

const deleteProduct=async(req,res)=>{
    try{

        const product=await Product.findById(
            req.params.PRODUCT_ID
        );


        if(!product){
            return res.status(404).json({
                success:false,
                message:"Product not found"
            });
        }


        if(
            req.user.role!=="admin" &&
            product.createdBy.toString()!==req.user.id
        ){
            return res.status(403).json({
                success:false,
                message:"Access denied"
            });
        }


        await product.deleteOne();


        res.status(200).json({
            success:true,
            message:"Product deleted successfully"
        });


    }catch(error){

        res.status(500).json({
            success:false,
            message:error.message
        });

    }
};



// GET PRODUCTS BY CATEGORY

const getProductsByCategory=async(req,res)=>{
    try{

        const products=await Product.find({
            category_id:req.params.CATEGORY_ID
        });


        res.status(200).json({
            success:true,
            products
        });


    }catch(error){

        res.status(500).json({
            success:false,
            message:error.message
        });

    }
};



// GET PRODUCTS BY BRAND

const getProductsByBrand=async(req,res)=>{
    try{

        const products=await Product.find({
            brand_id:req.params.BRAND_ID
        });


        res.status(200).json({
            success:true,
            products
        });


    }catch(error){

        res.status(500).json({
            success:false,
            message:error.message
        });

    }
};



// GET PRODUCTS BY VENDOR

const getProductsByVendor=async(req,res)=>{
    try{

        const products=await Product.find({
            createdBy:req.params.VENDOR_ID
        });


        res.status(200).json({
            success:true,
            products
        });


    }catch(error){

        res.status(500).json({
            success:false,
            message:error.message
        });

    }
};



// GET MY PRODUCTS

const getMyProducts=async(req,res)=>{
    try{

        const products=await Product.find({
            createdBy:req.user.id
        });


        res.status(200).json({
            success:true,
            products
        });


    }catch(error){

        res.status(500).json({
            success:false,
            message:error.message
        });

    }
};



// FEATURED PRODUCTS

const getFeaturedProducts=async(req,res)=>{
    try{

        const products=await Product.find({
            isFeatured:true
        });


        res.status(200).json({
            success:true,
            products
        });


    }catch(error){

        res.status(500).json({
            success:false,
            message:error.message
        });

    }
};



// LATEST PRODUCTS

const getLatestProducts=async(req,res)=>{
    try{

        const products=await Product.find()
        .sort({
            createdAt:-1
        })
        .limit(10);


        res.status(200).json({
            success:true,
            products
        });


    }catch(error){

        res.status(500).json({
            success:false,
            message:error.message
        });

    }
};



// TOP RATED PRODUCTS

const getTopRatedProducts=async(req,res)=>{
    try{

        const products=await Product.find()
        .sort({
            "averageRating":-1
        });


        res.status(200).json({
            success:true,
            products
        });


    }catch(error){

        res.status(500).json({
            success:false,
            message:error.message
        });

    }
};



// SEARCH PRODUCT

const searchProduct=async(req,res)=>{
    try{

        const {query}=req.query;


        const products=await Product.find({
            $or:[
                {
                    name:{
                        $regex:query,
                        $options:"i"
                    }
                },
                {
                    description:{
                        $regex:query,
                        $options:"i"
                    }
                }
            ]
        });


        res.status(200).json({
            success:true,
            products
        });


    }catch(error){

        res.status(500).json({
            success:false,
            message:error.message
        });

    }
};



module.exports={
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
};