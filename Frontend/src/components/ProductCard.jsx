import React from "react";
import { Link } from "react-router-dom";
import { useDispatch } from "react-redux";
import { toast } from "react-toastify";
import { Card, Button } from "react-bootstrap";
import { FiHeart } from "react-icons/fi";
import StarRating from "./StarRating.jsx";
import { formatINR, resolveImage, finalPrice } from "../utils/format.js";
import { useApp } from "../context/AppContext.jsx";
import { addToCart } from "../redux/cartSlice.js";

const ProductCard = ({ product }) => {
  const { toggleWishlist, isInWishlist, token } = useApp();
  const dispatch = useDispatch();
  const price = finalPrice(product);
  const hasDiscount = product.discount > 0;
  const wished = isInWishlist(product._id);

  const handleAdd = async () => {
    if (!product.isAvailable) {
      toast.error("This product is out of stock");
      return;
    }
    if (!token) {
      toast.info("Please log in to add items to your cart");
      return;
    }
    dispatch(addToCart({ product_id: product._id, quantity: 1 }));
  };

  const handleWishlist = (e) => {
    e.preventDefault();
    e.stopPropagation();
    toggleWishlist(product);
  };

  return (
    <Card className="product-card card-shadow h-100 border-0 p-3">
      <Link to={`/product/${product._id}`} className="text-decoration-none d-block">
        <div className="product-thumb mb-3 position-relative">
          <button
            type="button"
            className="wishlist-btn"
            aria-label={wished ? "Remove from wishlist" : "Add to wishlist"}
            onClick={handleWishlist}
          >
            <FiHeart size={16} className={wished ? "wishlist-icon-filled" : ""} fill={wished ? "currentColor" : "none"} />
          </button>
          {hasDiscount && (
            <span className="product-discount-badge">{product.discount}% OFF</span>
          )}
          <img src={resolveImage(product.mainImage)} alt={product.name} loading="lazy" />
        </div>

        <h6 className="text-navy line-clamp-2 mb-1" style={{ minHeight: "2.5rem", fontSize: "14px" }}>
          {product.name}
        </h6>
      </Link>

      <Card.Body className="p-0 d-flex flex-column flex-grow-1">
        <StarRating rating={product.averageRating || 0} count={product.totalReviews || 0} />

        <div className="d-flex align-items-baseline gap-2 mt-1 flex-wrap">
          <span className="text-price fs-5 fw-semibold">{formatINR(price)}</span>
          {hasDiscount && (
            <>
              <span className="text-muted text-decoration-line-through small">MRP {formatINR(product.price)}</span>
              <span className="text-success small fw-medium">{product.discount}% off</span>
            </>
          )}
        </div>
        {hasDiscount && (
          <div className="small text-success fw-medium mb-1">
            You save {formatINR(product.price - price)}
          </div>
        )}

        {!product.isAvailable && (
          <span className="text-price small fw-medium mt-1">Currently unavailable</span>
        )}

        <Button
          onClick={handleAdd}
          disabled={!product.isAvailable}
          className="btn-cta rounded-pill mt-auto border small"
        >
          Add to Cart
        </Button>
      </Card.Body>
    </Card>
  );
};

export default ProductCard;
