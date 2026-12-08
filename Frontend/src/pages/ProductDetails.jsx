import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { toast } from "react-toastify";

import { getProductById, getProductsByCategory } from "../api/productApi";
import { addToCart } from "../api/cartApi";
import { getProductReviews, canReviewProduct, createReview } from "../api/reviewApi";
import { useApp } from "../context/AppContext";

import ProductCard from "../components/ProductCard";
import Rating from "../components/Rating";
import StarRatingInput from "../components/StarRatingInput";
import Loader from "../components/Loader";

const ProductDetails = () => {
  const { id } = useParams();
  const { user } = useApp();

  const [product, setProduct] = useState(null);
  const [related, setRelated] = useState([]);
  const [reviews, setReviews] = useState([]);
  const [quantity, setQuantity] = useState(1);
  const [mainImage, setMainImage] = useState("");
  const [loading, setLoading] = useState(true);

  // Review submission (only shown to customers with a delivered order
  // for this product who haven't already reviewed it)
  const [reviewEligibility, setReviewEligibility] = useState({
    purchased: false,
    alreadyReviewed: false,
    canReview: false,
  });
  const [ratingInput, setRatingInput] = useState(0);
  const [commentInput, setCommentInput] = useState("");
  const [submittingReview, setSubmittingReview] = useState(false);

  useEffect(() => {
    fetchProduct();
  }, [id]);

  useEffect(() => {
    fetchReviewEligibility();
  }, [id, user]);

  const fetchProduct = async () => {
    try {
      setLoading(true);

      const res = await getProductById(id);

      const productData = res.data.product;

      setProduct(productData);

      setMainImage(productData.mainImage);

      const relatedRes = await getProductsByCategory(
        productData.category_id._id,
      );

      setRelated(relatedRes.data.products);

      const reviewRes = await getProductReviews(id);

      setReviews(reviewRes.data.reviews);
    } catch (error) {
      console.log(error);
    } finally {
      setLoading(false);
    }
  };

  const fetchReviewEligibility = async () => {
    if (!user) {
      setReviewEligibility({
        purchased: false,
        alreadyReviewed: false,
        canReview: false,
      });
      return;
    }

    try {
      const res = await canReviewProduct(id);

      setReviewEligibility({
        purchased: res.purchased,
        alreadyReviewed: res.alreadyReviewed,
        canReview: res.canReview,
      });
    } catch (error) {
      console.log(error);
    }
  };

  const handleSubmitReview = async (e) => {
    e.preventDefault();

    if (ratingInput === 0) {
      toast.error("Please select a star rating");
      return;
    }

    if (!commentInput.trim()) {
      toast.error("Please write a short comment");
      return;
    }

    try {
      setSubmittingReview(true);

      await createReview({
        productId: id,
        rating: ratingInput,
        comment: commentInput.trim(),
      });

      toast.success("Review submitted successfully");

      setRatingInput(0);
      setCommentInput("");

      const reviewRes = await getProductReviews(id);
      setReviews(reviewRes.data.reviews);

      fetchReviewEligibility();
    } catch (error) {
      toast.error(
        error.response?.data?.message || "Failed to submit review",
      );
    } finally {
      setSubmittingReview(false);
    }
  };

  const handleCart = async () => {
    try {
      await addToCart({
        product_id: id,
        quantity,
      });

      alert("Product added to cart");
    } catch (error) {
      console.log(error);
    }
  };

  if (loading) {
    return <Loader />;
  }

  return (
    <div className="container mt-5">
      <div className="row">
        {/* Images */}

        <div className="col-md-6">
          <img
            src={`http://localhost:5000${mainImage}`}
            className="img-fluid rounded shadow"
            alt={product.name}
          />

          <div className="d-flex mt-3 gap-2">
            {product.productImages?.map((img, index) => (
              <img
                key={index}
                src={`http://localhost:5000${img}`}
                width="80"
                height="80"
                className="rounded border"
                style={{ cursor: "pointer" }}
                onClick={() => setMainImage(img)}
              />
            ))}
          </div>
        </div>

        {/* Details */}

        <div className="col-md-6">
          <h2 className="fw-bold">{product.name}</h2>

          <Rating rating={product.averageRating} />

          <p className="mt-3">{product.description}</p>

          <p>
            <strong>Brand:</strong> {product.brand_id.brandName}
          </p>

          <p>
            <strong>Category:</strong> {product.category_id.categoryName}
          </p>

          <h4>₹{product.price - (product.price * product.discount) / 100}</h4>

          <p className="text-muted">
            <del>₹{product.price}</del>{" "}
            <span className="text-success">{product.discount}% OFF</span>
          </p>

          <p>
            Available Quantity:
            <strong> {product.quantity}</strong>
          </p>

          <div className="d-flex align-items-center mb-3">
            <button
              className="btn btn-dark"
              disabled={quantity <= 1}
              onClick={() => setQuantity(quantity - 1)}
            >
              -
            </button>

            <span className="mx-3">{quantity}</span>

            <button
              className="btn btn-dark"
              disabled={quantity >= product.quantity}
              onClick={() => setQuantity(quantity + 1)}
            >
              +
            </button>
          </div>

          <button className="btn btn-warning px-4" onClick={handleCart}>
            Add To Cart
          </button>
        </div>
      </div>

      {/* Reviews */}

      <div className="mt-5">
        <h3>Customer Reviews</h3>

        {reviews.length > 0 ? (
          reviews.map((review) => (
            <div className="card p-3 mb-3" key={review._id}>
              <h6>{review.user.name}</h6>

              <Rating rating={review.rating} />

              <p>{review.comment}</p>
            </div>
          ))
        ) : (
          <p>No reviews available</p>
        )}

        {/* Write a review — only for signed-in customers whose order
            for this product has been delivered, and who haven't
            already reviewed it */}

        {user && reviewEligibility.canReview && (
          <div className="card p-3 mt-4">
            <h5>Write a Review</h5>

            <form onSubmit={handleSubmitReview}>
              <div className="mb-3">
                <StarRatingInput value={ratingInput} onChange={setRatingInput} />
              </div>

              <div className="mb-3">
                <textarea
                  className="form-control"
                  rows="3"
                  placeholder="Share your experience with this product..."
                  value={commentInput}
                  onChange={(e) => setCommentInput(e.target.value)}
                />
              </div>

              <button
                type="submit"
                className="btn btn-warning"
                disabled={submittingReview}
              >
                {submittingReview ? "Submitting..." : "Submit Review"}
              </button>
            </form>
          </div>
        )}

        {user &&
          reviewEligibility.purchased &&
          reviewEligibility.alreadyReviewed && (
            <p className="text-muted mt-3">
              You've already reviewed this product. Thank you!
            </p>
          )}

        {user &&
          !reviewEligibility.purchased &&
          !reviewEligibility.alreadyReviewed && (
            <p className="text-muted mt-3">
              Only customers who have purchased and received this product
              can leave a rating and review.
            </p>
          )}
      </div>

      {/* Related Products */}

      <div className="mt-5">
        <h3>Related Products</h3>

        <div className="row">
          {related.map((item) => (
            <div className="col-md-3 mb-4" key={item._id}>
              <ProductCard product={item} />
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default ProductDetails;
