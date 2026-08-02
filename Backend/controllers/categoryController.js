const Category=require("../models/categoryModel");


// CREATE CATEGORY

const createCategory=async(req,res)=>{
    try{

        const {categoryName}=req.body;


        if(!categoryName){
            return res.status(400).json({
                success:false,
                message:"Category name is required"
            });
        }


        const mainFile = req.files?.image?.[0];

        if(!mainFile){
            return res.status(400).json({
                success:false,
                message:"Category image is required"
            });
        }


        const existingCategory=await Category.findOne({
            categoryName
        });


        if(existingCategory){
            return res.status(400).json({
                success:false,
                message:"Category already exists"
            });
        }


        const galleryFiles = req.files?.images || [];
        const categoryImages = galleryFiles.map(
            (file) => `/uploads/categories/${file.filename}`
        );


        const category=await Category.create({

            categoryName,

            categoryImage:`/uploads/categories/${mainFile.filename}`,

            categoryImages,

            createdBy:req.user.id,

            updatedBy:req.user.id

        });


        res.status(201).json({
            success:true,
            message:"Category created successfully",
            category
        });


    }catch(error){

        res.status(500).json({
            success:false,
            message:error.message
        });

    }
};



// GET ALL CATEGORIES

const getAllCategories=async(req,res)=>{
    try{

        const categories=await Category.find()
        .populate("createdBy","name email")
        .populate("updatedBy","name email")
        .sort({
            createdAt:-1
        });


        res.status(200).json({
            success:true,
            count:categories.length,
            categories
        });


    }catch(error){

        res.status(500).json({
            success:false,
            message:error.message
        });

    }
};



// GET ACTIVE CATEGORIES

const getActiveCategories=async(req,res)=>{
    try{

        const categories=await Category.find({
            isActive:true
        })
        .sort({
            createdAt:-1
        });


        res.status(200).json({
            success:true,
            count:categories.length,
            categories
        });


    }catch(error){

        res.status(500).json({
            success:false,
            message:error.message
        });

    }
};



// GET CATEGORY BY ID

const getCategoryById=async(req,res)=>{
    try{

        const category=await Category.findById(
            req.params.CATEGORY_ID
        );


        if(!category){
            return res.status(404).json({
                success:false,
                message:"Category not found"
            });
        }


        res.status(200).json({
            success:true,
            category
        });


    }catch(error){

        res.status(500).json({
            success:false,
            message:error.message
        });

    }
};



// UPDATE CATEGORY

const updateCategory=async(req,res)=>{
    try{

        const {categoryName}=req.body;


        const updateData={

            categoryName,

            updatedBy:req.user.id

        };


        const mainFile = req.files?.categoryImage?.[0];

        if(mainFile){

            updateData.categoryImage=
            `/uploads/categories/${mainFile.filename}`;

        }


        const galleryFiles = req.files?.images || [];

        if(galleryFiles.length > 0){

            updateData.categoryImages = galleryFiles.map(
                (file) => `/uploads/categories/${file.filename}`
            );

        }


        const category=await Category.findByIdAndUpdate(

            req.params.CATEGORY_ID,

            updateData,

            {
                new:true,
                runValidators:true
            }

        );


        if(!category){
            return res.status(404).json({
                success:false,
                message:"Category not found"
            });
        }


        res.status(200).json({
            success:true,
            message:"Category updated successfully",
            category
        });


    }catch(error){

        res.status(500).json({
            success:false,
            message:error.message
        });

    }
};



// DELETE CATEGORY

const deleteCategory=async(req,res)=>{
    try{

        const category=await Category.findByIdAndDelete(
            req.params.CATEGORY_ID
        );


        if(!category){
            return res.status(404).json({
                success:false,
                message:"Category not found"
            });
        }


        res.status(200).json({
            success:true,
            message:"Category deleted successfully"
        });


    }catch(error){

        res.status(500).json({
            success:false,
            message:error.message
        });

    }
};



// UPDATE CATEGORY STATUS

const updateCategoryStatus=async(req,res)=>{
    try{

        const {isActive}=req.body;


        const category=await Category.findByIdAndUpdate(

            req.params.CATEGORY_ID,

            {
                isActive,
                updatedBy:req.user.id
            },

            {
                new:true
            }

        );


        if(!category){
            return res.status(404).json({
                success:false,
                message:"Category not found"
            });
        }


        res.status(200).json({
            success:true,
            message:"Category status updated successfully",
            category
        });


    }catch(error){

        res.status(500).json({
            success:false,
            message:error.message
        });

    }
};


module.exports={
    createCategory,
    getAllCategories,
    getActiveCategories,
    getCategoryById,
    updateCategory,
    deleteCategory,
    updateCategoryStatus
};