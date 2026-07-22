require("dotenv").config();

const express=require("express");
const cors=require("cors");
const cookieParser=require("cookie-parser");
const morgan=require("morgan");
const path=require("path");
const connectDB=require("./config/db");

const app=express();

connectDB();

app.use(cors({
    origin:process.env.CLIENT_URL || "http://localhost:5173",
    credentials:true
}));

app.use(express.json());
app.use(express.urlencoded({extended:true}));
app.use(cookieParser());
app.use(morgan("dev"));

app.use("/uploads",express.static(path.join(__dirname,"uploads")));


// Routes

const authRoutes=require("./routes/authRoutes");
const userRoutes=require("./routes/userRoutes");
const brandRoutes=require("./routes/brandRoutes");
const categoryRoutes=require("./routes/categoryRoutes");
const productRoutes=require("./routes/productRoutes");
const cartRoutes=require("./routes/cartRoutes");
// const orderRoutes=require("./routes/orderRoutes");
// const reviewRoutes=require("./routes/reviewRoutes");


app.use("/api/auth",authRoutes);
app.use("/api/users",userRoutes);
app.use("/api/brands",brandRoutes);
app.use("/api/categories",categoryRoutes);
app.use("/api/products",productRoutes);
app.use("/api/cart",cartRoutes);
// app.use("/api/orders",orderRoutes);
// app.use("/api/reviews",reviewRoutes);


// Default Route

app.get("/",(req,res)=>{
    res.status(200).json({
        success:true,
        message:"Welcome to Multi-Role MERN E-Commerce API"
    });
});


// 404 Handler

app.use((req,res)=>{
    res.status(404).json({
        success:false,
        message:"Route Not Found"
    });
});


// Global Error Handler

app.use((err,req,res,next)=>{
    console.error(err);
    res.status(err.status||500).json({
        success:false,
        message:err.message||"Internal Server Error"
    });
});


const PORT=process.env.PORT||5000;

app.listen(PORT,()=>{
    console.log(`Server running on http://localhost:${PORT}`);
});