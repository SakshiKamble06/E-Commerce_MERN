const User=require("../models/userModel");


// GET ALL USERS

const getAllUsers=async(req,res)=>{
    try{

        const users=await User.find()
        .select("-password")
        .sort({createdAt:-1});

        res.status(200).json({
            success:true,
            count:users.length,
            users
        });

    }catch(error){

        res.status(500).json({
            success:false,
            message:error.message
        });

    }
};

// GET USER BY ID

const getUserById=async(req,res)=>{
    try{

        const user=await User.findById(
            req.params.USER_ID
        )
        .select("-password");

        if(!user){
            return res.status(404).json({
                success:false,
                message:"User not found"
            });
        }

        res.status(200).json({
            success:true,
            user
        });

    }catch(error){

        res.status(500).json({
            success:false,
            message:error.message
        });

    }
};


// UPDATE PROFILE

const updateProfile=async(req,res)=>{
    try{

        const {
            name,
            contactNumber,
            address
        }=req.body;


        const user=await User.findByIdAndUpdate(
            req.user.id,
            {
                name,
                contactNumber,
                address
            },
            {
                new:true,
                runValidators:true
            }
        )
        .select("-password");


        res.status(200).json({
            success:true,
            message:"Profile updated successfully",
            user
        });

    }catch(error){

        res.status(500).json({
            success:false,
            message:error.message
        });

    }
};

// UPLOAD PROFILE IMAGE

const uploadProfileImage=async(req,res)=>{
    try{

        if(!req.file){
            return res.status(400).json({
                success:false,
                message:"Profile image required"
            });
        }


        const user=await User.findByIdAndUpdate(
            req.user.id,
            {
                profileImage:`/uploads/profiles/${req.file.filename}`
            },
            {
                new:true
            }
        )
        .select("-password");


        res.status(200).json({
            success:true,
            message:"Profile image uploaded successfully",
            user
        });

    }catch(error){

        res.status(500).json({
            success:false,
            message:error.message
        });

    }
};

// UPDATE USER ROLE

const updateRole=async(req,res)=>{
    try{

        const {role}=req.body;


        if(!["admin","vendor","customer"].includes(role)){
            return res.status(400).json({
                success:false,
                message:"Invalid role"
            });
        }

        const user=await User.findByIdAndUpdate(
            req.params.USER_ID,
            {
                role
            },
            {
                new:true,
                runValidators:true
            }
        )
        .select("-password");

        if(!user){
            return res.status(404).json({
                success:false,
                message:"User not found"
            });
        }

        res.status(200).json({
            success:true,
            message:"User role updated successfully",
            user
        });

    }catch(error){

        res.status(500).json({
            success:false,
            message:error.message
        });

    }
};


// UPDATE USER STATUS

const updateStatus=async(req,res)=>{
    try{

        const {isActive}=req.body;


        const user=await User.findByIdAndUpdate(
            req.params.USER_ID,
            {
                isActive
            },
            {
                new:true
            }
        );

        if(!user){
            return res.status(404).json({
                success:false,
                message:"User not found"
            });
        }
        res.status(200).json({
            success:true,
            message:"User status updated successfully",
            isActive:user.isActive
        });

    }catch(error){

        res.status(500).json({
            success:false,
            message:error.message
        });

    }
};

// DELETE USER

const deleteUser=async(req,res)=>{
    try{

        const user=await User.findById(
            req.params.USER_ID
        );


        if(!user){
            return res.status(404).json({
                success:false,
                message:"User not found"
            });
        }


        await user.deleteOne();


        res.status(200).json({
            success:true,
            message:"User deleted successfully"
        });

    }catch(error){

        res.status(500).json({
            success:false,
            message:error.message
        });

    }
};


module.exports={
    getAllUsers,
    getUserById,
    updateProfile,
    uploadProfileImage,
    updateRole,
    updateStatus,
    deleteUser
};