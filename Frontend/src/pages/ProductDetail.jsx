import React, { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";
import { useDispatch } from "react-redux";
import { toast } from "react-toastify";
import { Container, Row, Col, Card, Button, Form } from "react-bootstrap";
import api from "../api/axios.js";
import Loader from "../components/Loader.jsx";
import StarRating from "../components/StarRating.jsx";
import { formatINR, resolveImage, finalPrice } from "../utils/format.js";
import { useApp } from "../context/AppContext.jsx";
import { addToCart } from "../redux/cartSlice.js";

const ProductDetail = () => {
  const { id } = useParams();
  const { user } = useApp();
  const dispatch = useDispatch();

  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);
  const [activeImg, setActiveImg] = useState(0);
  const [qty, setQty] = useState(1);

  const [reviews, setReviews] = useState([]);
  const [reviewsLoading, setReviewsLoading] = useState(true);
  const [reviewForm, setReviewForm] = useState({ rating: 5, comment: "" });
  const [submitting, setSubmitting] = useState(false);

  const loadProduct = () => {
    setLoading(true);
    api
      .get(`/api/products/getProductById/${id}`)
      .then(({ data }) => setProduct(data.product))
      .catch(() => setProduct(null))
      .finally(() => setLoading(false));
  };

  const loadReviews = () => {
    setReviewsLoading(true);
    api
      .get(`/api/reviews/getProductReviews/${id}`)
      .then(({ data }) => setReviews(data.reviews || []))
      .catch(() => setReviews([]))
      .finally(() => setReviewsLoading(false));
  };

  useEffect(() => {
    setActiveImg(0);
    setQty(1);
    loadProduct();
    loadReviews();
    window.scrollTo(0, 0);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [id]);

  const submitReview = async (e) => {
    e.preventDefault();
    if (!user) {
      toast.info("Please log in to leave a review");
      return;
    }
    if (!reviewForm.comment.trim()) {
      toast.error("Please write a comment");
      return;
    }
    setSubmitting(true);
    try {
      await api.post("/api/reviews/createReview", {
        productId: id,
        rating: Number(reviewForm.rating),
        comment: reviewForm.comment.trim(),
      });
      toast.success("Review submitted");
      setReviewForm({ rating: 5, comment: "" });
      loadReviews();
      loadProduct();
    } catch (error) {
      toast.error(error?.response?.data?.message || "Could not submit review");
    } finally {
      setSubmitting(false);
    }
  };

  if (loading) return <Loader label="Loading product..." />;
  if (!product) {
    return (
      <Container style={{ maxWidth: "900px" }} className="px-4 py-5 text-center">
        <h4 className="fw-semibold text-navy mb-2">Product not found</h4>
        <Link to="/products" className="text-link hover-underline">Browse all products</Link>
      </Container>
    );
  }

  const images = [product.mainImage, ...(product.productImages || [])].filter(Boolean);
  const price = finalPrice(product);

  return (
    <Container fluid="xl" className="px-3 py-4">
      <div className="small text-muted mb-3 d-flex gap-1 flex-wrap">
        <Link to="/" className="text-link hover-underline">Home</Link>
        <span>/</span>
        {product.category_id && (
          <>
            <Link to={`/category/${product.category_id._id}`} className="text-link hover-underline">
              {product.category_id.categoryName}
            </Link>
            <span>/</span>
          </>
        )}
        <span>{product.name}</span>
      </div>

      <Card className="card-shadow border-0 p-4">
        <Row className="g-4">
          {/* Gallery */}
          <Col lg={5}>
            <div className="product-thumb mb-3">
              <img src={resolveImage(images[activeImg])} alt={product.name} />
            </div>
            {images.length > 1 && (
              <div className="d-flex gap-2 flex-wrap">
                {images.map((img, i) => (
                  <button
                    key={i}
                    onClick={() => setActiveImg(i)}
                    className="btn p-0 border rounded overflow-hidden"
                    style={{
                      width: "64px",
                      height: "64px",
                      borderColor: activeImg === i ? "var(--accent)" : "#dee2e6",
                      borderWidth: activeImg === i ? "2px" : "1px",
                    }}
                  >
                    <img src={resolveImage(img)} alt="" className="w-100 h-100 object-fit-contain" />
                  </button>
                ))}
              </div>
            )}
          </Col>

          {/* Info */}
          <Col lg={4}>
            <h4 className="fw-semibold text-navy mb-1">{product.name}</h4>
            {product.brand_id && (
              <p className="text-link small mb-2">Brand: {product.brand_id.brandName}</p>
            )}
            <StarRating rating={product.averageRating || 0} count={product.totalReviews || 0} size={16} />

            <hr />

            <div className="mb-3">
              <span className="fs-4 text-price fw-semibold">{formatINR(price)}</span>
              {product.discount > 0 && (
                <>
                  <span className="text-muted text-decoration-line-through ms-2 small">MRP {formatINR(product.price)}</span>
                  <span className="text-success ms-2 small fw-medium">({product.discount}% off)</span>
                </>
              )}
              {product.discount > 0 && (
                <div className="small text-success fw-medium mt-1">
                  You save {formatINR(product.price - price)}
                </div>
              )}
              <div className="small text-muted mt-1">Inclusive of all taxes</div>
            </div>

            <p className="small text-secondary" style={{ whiteSpace: "pre-line", lineHeight: 1.6 }}>
              {product.description}
            </p>
          </Col>

          {/* Buy box */}
          <Col lg={3}>
            <Card className="border p-3">
              <div className="fs-4 text-price fw-semibold mb-1">{formatINR(price)}</div>
              <p className={`small fw-medium mb-3 ${product.isAvailable ? "text-success" : "text-price"}`}>
                {product.isAvailable ? "In Stock" : "Currently unavailable"}
              </p>

              {product.isAvailable && (
                <Form.Group className="d-flex align-items-center gap-2 mb-3">
                  <Form.Label htmlFor="qty" className="small mb-0">Qty:</Form.Label>
                  <Form.Select
                    id="qty"
                    value={qty}
                    onChange={(e) => setQty(Number(e.target.value))}
                    size="sm"
                    style={{ width: "80px" }}
                  >
                    {Array.from({ length: Math.min(product.quantity, 10) || 1 }).map((_, i) => (
                      <option key={i} value={i + 1}>{i + 1}</option>
                    ))}
                  </Form.Select>
                </Form.Group>
              )}

              <Button
                onClick={() => {
                  if (!user) {
                    toast.info("Please log in to add items to your cart");
                    return;
                  }
                  dispatch(addToCart({ product_id: product._id, quantity: qty }));
                }}
                disabled={!product.isAvailable}
                className="btn-cta rounded-pill w-100 mb-2 border"
              >
                Add to Cart
              </Button>
              <Link to="/cart" className="btn btn-amazon-accent rounded-pill w-100">
                Go to Cart
              </Link>
            </Card>
          </Col>
        </Row>
      </Card>

      {/* Reviews */}
      <Card className="card-shadow border-0 p-4 mt-4">
        <h5 className="fw-semibold text-navy mb-3">Customer Reviews</h5>

        {reviewsLoading ? (
          <Loader label="Loading reviews..." />
        ) : reviews.length === 0 ? (
          <p className="small text-muted mb-4">No reviews yet — be the first to share your thoughts.</p>
        ) : (
          <div className="d-flex flex-column gap-3 mb-4">
            {reviews.map((r) => (
              <div key={r._id} className="border-bottom pb-3">
                <div className="d-flex align-items-center gap-2 mb-1">
                  <span className="fw-medium small">{r.user?.name || "Anonymous"}</span>
                  <StarRating rating={r.rating} />
                </div>
                <p className="small text-secondary mb-0">{r.comment}</p>
              </div>
            ))}
          </div>
        )}

        <Form onSubmit={submitReview} className="border-top pt-3">
          <h6 className="fw-medium small mb-2">Write a review</h6>
          <Form.Group className="d-flex align-items-center gap-2 mb-2">
            <Form.Label className="small mb-0">Rating:</Form.Label>
            <Form.Select
              value={reviewForm.rating}
              onChange={(e) => setReviewForm((f) => ({ ...f, rating: e.target.value }))}
              size="sm"
              style={{ width: "140px" }}
            >
              {[5, 4, 3, 2, 1].map((n) => (
                <option key={n} value={n}>{n} star{n > 1 ? "s" : ""}</option>
              ))}
            </Form.Select>
          </Form.Group>
          <Form.Control
            as="textarea"
            rows={3}
            value={reviewForm.comment}
            onChange={(e) => setReviewForm((f) => ({ ...f, comment: e.target.value }))}
            placeholder={user ? "Share your experience with this product" : "Log in to write a review"}
            disabled={!user}
            className="mb-2 small"
          />
          <Button type="submit" disabled={!user || submitting} className="bg-navy border-0 small">
            {submitting ? "Submitting..." : "Submit Review"}
          </Button>
        </Form>
      </Card>
    </Container>
  );
};

export default ProductDetail;
