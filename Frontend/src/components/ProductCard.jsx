import React from "react";
import { Link } from "react-router-dom";
import { toast } from "react-toastify";
import { Card, Button } from "react-bootstrap";
import StarRating from "./StarRating.jsx";
import { formatINR, resolveImage, finalPrice } from "../utils/format.js";
import { useApp } from "../context/AppContext.jsx";

const ProductCard = ({ product }) => {
  const { addToCart } = useApp();
  const price = finalPrice(product);
  const hasDiscount = product.discount > 0;

  const handleAdd = async () => {
    if (!product.isAvailable) {
      toast.error("This product is out of stock");
      return;
    }
    await addToCart(product._id, 1);
  };

  return (
    <Card className="product-card card-shadow h-100 border-0 p-3">
      <Link to={`/product/${product._id}`} className="text-decoration-none d-block">
        <div className="product-thumb mb-3">
          <img src={resolveImage(product.mainImage)} alt={product.name} loading="lazy" />
        </div>

        <h6 className="text-navy line-clamp-2 mb-1" style={{ minHeight: "2.5rem", fontSize: "14px" }}>
          {product.name}
        </h6>
      </Link>

      <Card.Body className="p-0 d-flex flex-column flex-grow-1">
        <StarRating rating={product.averageRating || 0} count={product.totalReviews || 0} />

        <div className="d-flex align-items-baseline gap-2 mt-1">
          <span className="text-price fs-5 fw-semibold">{formatINR(price)}</span>
          {hasDiscount && (
            <span className="text-muted text-decoration-line-through small">{formatINR(product.price)}</span>
          )}
          {hasDiscount && <span className="text-success small fw-medium">{product.discount}% off</span>}
        </div>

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
