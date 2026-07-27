const User=require("../models/userModel");
const jwt=require("jsonwebtoken");
const crypto=require("crypto");

const {
    sendWelcomeEmail,
    sendPasswordResetEmail
}=require("../services/emailService");

require("dotenv").config();


// ================= REGISTER USER =================

const register=async(req,res)=>{
    try{

        const {
            name,
            email,
            password,
            contactNumber
        }=req.body;


        if(!name||!email||!password||!contactNumber){

            return res.status(400).json({
                success:false,
                message:"All fields are required"
            });

        }


        const existingUser=await User.findOne({
            email
        });


        if(existingUser){

            return res.status(400).json({
                success:false,
                message:"Email already exists"
            });

        }


        const user=await User.create({

            name,
            email,
            password,
            contactNumber,
            role:"customer",
            isActive:true,
            profileImage:req.file ? `/uploads/profiles/${req.file.filename}` : ""

        });


        await sendWelcomeEmail(user);


        res.status(201).json({

            success:true,
            message:"Registration successful"

        });


    }catch(error){

        console.log(error);

        res.status(500).json({

            success:false,
            message:error.message

        });

    }
};



// ================= LOGIN USER =================

const login=async(req,res)=>{
    try{

        const {
            email,
            password
        }=req.body;


        const user=await User.findOne({
            email
        }).select("+password");


        if(!user){

            return res.status(400).json({

                success:false,
                message:"Invalid email"

            });

        }


        if(!user.isActive){

            return res.status(401).json({

                success:false,
                message:"Account is inactive"

            });

        }


        const isMatch=await user.comparePassword(password);


        if(!isMatch){

            return res.status(400).json({

                success:false,
                message:"Invalid password"

            });

        }


        const token=jwt.sign(

            {
                id:user._id,
                role:user.role
            },

            process.env.JWT_SECRET,

            {
                expiresIn:"7d"
            }

        );


        res.status(200).json({

            success:true,
            message:"Login successful",

            token,

            user:{
                id:user._id,
                name:user.name,
                email:user.email,
                contactNumber:user.contactNumber,
                role:user.role,
                profileImage:user.profileImage
            }

        });


    }catch(error){

        res.status(500).json({

            success:false,
            message:error.message

        });

    }
};



// ================= GET USER INFO =================

const getUserInfo=async(req,res)=>{
    try{

        const user=await User.findById(
            req.user.id
        )
        .select("-password");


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



// ================= CHANGE PASSWORD =================

const changePassword=async(req,res)=>{
    try{
        const {
            currentPassword,
            newPassword
        }=req.body;

        if(!currentPassword || !newPassword){
            return res.status(400).json({
                success:false,
                message:"Current password and new password are required"
            });
        }

const user=await User.findById(
    req.user.id
).select("+password");

        if(!user){
            return res.status(404).json({
                success:false,
                message:"User not found"
            });
        }

        const isMatch=await user.comparePassword(currentPassword);

        if(!isMatch){
            return res.status(400).json({
                success:false,
                message:"Current password incorrect"
            });
        }

        user.password=newPassword;

        await user.save();

        res.status(200).json({
            success:true,
            message:"Password changed successfully"
        });

    }catch(error){
        console.log("CHANGE PASSWORD ERROR:",error);
        res.status(500).json({
            success:false,
            message:error.message
        });
    }
};



// ================= FORGOT PASSWORD =================

const forgotPassword=async(req,res)=>{
    try{

        const {
            email
        }=req.body;


        const user=await User.findOne({
            email
        });


        if(!user){

            return res.status(404).json({

                success:false,
                message:"User not found"

            });

        }


        const otp=Math.floor(
            100000+Math.random()*900000
        ).toString();


        user.resetToken=otp;

        user.resetTokenExpire=
        Date.now()+10*60*1000;


        await user.save();


        await sendPasswordResetEmail(
            user,
            otp
        );


        res.status(200).json({

            success:true,
            message:"OTP sent successfully"

        });


    }catch(error){

        res.status(500).json({

            success:false,
            message:error.message

        });

    }
};



// ================= RESET PASSWORD =================

const resetPassword=async(req,res)=>{
    try{

        const {
            token,
            password
        }=req.body;


        const user=await User.findOne({

            resetToken:token,

            resetTokenExpire:{
                $gt:Date.now()
            }

        });


        if(!user){

            return res.status(400).json({

                success:false,
                message:"Invalid or expired token"

            });

        }


        user.password=password;

        user.resetToken=null;

        user.resetTokenExpire=null;


        await user.save();


        res.status(200).json({

            success:true,
            message:"Password reset successful"

        });


    }catch(error){

        res.status(500).json({

            success:false,
            message:error.message

        });

    }
};


module.exports={
    register,
    login,
    getUserInfo,
    changePassword,
    forgotPassword,
    resetPassword
};