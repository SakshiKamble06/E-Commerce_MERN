const Review = require("../models/reviewModel");
const Product = require("../models/productModel");




// ================= CREATE REVIEW =================


const createReview = async (req, res) => {

    try {


        const {
            productId,
            rating,
            comment
        } = req.body;



        if (!productId || !rating || !comment) {

            return res.status(400).json({

                success:false,
                message:"All fields are required"

            });

        }




        const product = await Product.findById(productId);



        if(!product){

            return res.status(404).json({

                success:false,
                message:"Product not found"

            });

        }





        const alreadyReviewed = await Review.findOne({

            product: productId,
            user: req.user.id

        });





        if(alreadyReviewed){

            return res.status(400).json({

                success:false,
                message:"You already reviewed this product"

            });

        }






        const review = await Review.create({

            user:req.user.id,

            product:productId,

            rating,

            comment

        });


        product.reviews.push({

            user_id:req.user.id,
            rating,
            comment

        });

        await product.save();






        res.status(201).json({

            success:true,

            message:"Review added successfully",

            review

        });






    } catch(error){


        res.status(500).json({

            success:false,
            message:error.message

        });


    }

};









// ================= GET PRODUCT REVIEWS =================


const getProductReviews = async(req,res)=>{


    try {



        const reviews = await Review.find({

            product:req.params.productId

        })

        .populate(
            "user",
            "name profileImage"
        )

        .sort({
            createdAt:-1
        });







        res.status(200).json({

            success:true,

            count:reviews.length,

            reviews

        });






    }catch(error){


        res.status(500).json({

            success:false,
            message:error.message

        });

    }


};









// ================= UPDATE REVIEW =================


const updateReview = async(req,res)=>{


    try {


        const {
            rating,
            comment
        } = req.body;



        const review = await Review.findById(
            req.params.id
        );




        if(!review){


            return res.status(404).json({

                success:false,
                message:"Review not found"

            });

        }





        if(review.user.toString() !== req.user.id){


            return res.status(403).json({

                success:false,
                message:"You can update only your review"

            });


        }






        review.rating = rating || review.rating;

        review.comment = comment || review.comment;



        await review.save();


        await Product.updateOne(
            { _id: review.product, "reviews.user_id": review.user },
            { $set: { "reviews.$.rating": review.rating, "reviews.$.comment": review.comment } }
        );






        res.status(200).json({

            success:true,

            message:"Review updated successfully",

            review

        });







    }catch(error){


        res.status(500).json({

            success:false,
            message:error.message

        });

    }

};









// ================= DELETE REVIEW =================


const deleteReview = async(req,res)=>{


    try {



        const review = await Review.findById(
            req.params.id
        );




        if(!review){


            return res.status(404).json({

                success:false,
                message:"Review not found"

            });

        }






        if(

            review.user.toString() !== req.user.id &&

            req.user.role !== "admin"

        ){


            return res.status(403).json({

                success:false,
                message:"You are not allowed to delete this review"

            });


        }






        await Review.findByIdAndDelete(
            req.params.id
        );


        await Product.updateOne(
            { _id: review.product },
            { $pull: { reviews: { user_id: review.user } } }
        );






        res.status(200).json({

            success:true,

            message:"Review deleted successfully"

        });







    }catch(error){


        res.status(500).json({

            success:false,
            message:error.message

        });

    }


};


// ================= GET ALL REVIEWS (ADMIN) =================


const getAllReviews = async (req, res) => {

    try {

        const reviews = await Review.find()

        .populate(
            "user",
            "name email profileImage"
        )

        .populate(
            "product",
            "name mainImage"
        )

        .sort({
            createdAt: -1
        });


        res.status(200).json({

            success: true,

            count: reviews.length,

            reviews

        });

    } catch (error) {

        res.status(500).json({

            success: false,
            message: error.message

        });

    }

};


// ================= GET RECENT REVIEWS (PUBLIC — for homepage testimonials) =================


const getRecentReviews = async (req, res) => {

    try {

        const limit = Math.min(Number(req.query.limit) || 8, 20);

        const reviews = await Review.find({
            rating: { $gte: 4 },
            comment: { $exists: true, $ne: "" }
        })

        .populate(
            "user",
            "name profileImage"
        )

        .populate(
            "product",
            "name mainImage"
        )

        .sort({
            createdAt: -1
        })

        .limit(limit);


        res.status(200).json({

            success: true,

            count: reviews.length,

            reviews

        });

    } catch (error) {

        res.status(500).json({

            success: false,
            message: error.message

        });

    }

};


module.exports = {
    createReview,
    getProductReviews,
    updateReview,
    deleteReview,
    getAllReviews,
    getRecentReviews
};