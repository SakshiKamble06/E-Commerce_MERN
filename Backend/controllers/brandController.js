const Brand=require("../models/brandModel");


// CREATE BRAND

const createBrand=async(req,res)=>{
    try{

        const {brandName}=req.body;


        if(!brandName){
            return res.status(400).json({
                success:false,
                message:"Brand name is required"
            });
        }


        const existingBrand=await Brand.findOne({
            brandName
        });


        if(existingBrand){
            return res.status(400).json({
                success:false,
                message:"Brand already exists"
            });
        }


        if(!req.file){
            return res.status(400).json({
                success:false,
                message:"Brand image is required"
            });
        }


        const brand=await Brand.create({

            brandName,

            brandImage:`/uploads/brands/${req.file.filename}`,

            createdBy:req.user.id,

            updatedBy:req.user.id

        });


        res.status(201).json({
            success:true,
            message:"Brand created successfully",
            brand
        });


    }catch(error){

        res.status(500).json({
            success:false,
            message:error.message
        });

    }
};



// GET ALL BRANDS

const getAllBrands=async(req,res)=>{
    try{

        const brands=await Brand.find()
        .populate("createdBy","name email")
        .populate("updatedBy","name email")
        .sort({
            createdAt:-1
        });


        res.status(200).json({
            success:true,
            count:brands.length,
            brands
        });


    }catch(error){

        res.status(500).json({
            success:false,
            message:error.message
        });

    }
};



// GET SINGLE BRAND

const getSingleBrand=async(req,res)=>{
    try{

        const brand=await Brand.findById(
            req.params.id
        )
        .populate("createdBy","name email")
        .populate("updatedBy","name email");


        if(!brand){
            return res.status(404).json({
                success:false,
                message:"Brand not found"
            });
        }


        res.status(200).json({
            success:true,
            brand
        });


    }catch(error){

        res.status(500).json({
            success:false,
            message:error.message
        });

    }
};



// UPDATE BRAND

const updateBrand=async(req,res)=>{
    try{

        const {brandName}=req.body;


        const updateData={

            brandName,

            updatedBy:req.user.id

        };


        if(req.file){

            updateData.brandImage=
            `/uploads/brands/${req.file.filename}`;

        }


        const brand=await Brand.findByIdAndUpdate(

            req.params.id,

            updateData,

            {
                new:true,
                runValidators:true
            }

        );


        if(!brand){
            return res.status(404).json({
                success:false,
                message:"Brand not found"
            });
        }


        res.status(200).json({
            success:true,
            message:"Brand updated successfully",
            brand
        });


    }catch(error){

        res.status(500).json({
            success:false,
            message:error.message
        });

    }
};



// DELETE BRAND

const deleteBrand=async(req,res)=>{
    try{

        const brand=await Brand.findByIdAndDelete(
            req.params.id
        );


        if(!brand){
            return res.status(404).json({
                success:false,
                message:"Brand not found"
            });
        }


        res.status(200).json({
            success:true,
            message:"Brand deleted successfully"
        });


    }catch(error){

        res.status(500).json({
            success:false,
            message:error.message
        });

    }
};


module.exports={
    createBrand,
    getAllBrands,
    getSingleBrand,
    updateBrand,
    deleteBrand
};