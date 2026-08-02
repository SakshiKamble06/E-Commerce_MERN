import React from "react";
import { Link, useNavigate } from "react-router-dom";
import { useSelector, useDispatch } from "react-redux";
import { FiTrash2 } from "react-icons/fi";
import { Container, Row, Col, Card, Button } from "react-bootstrap";
import { useApp } from "../context/AppContext.jsx";
import { formatINR, resolveImage, finalPrice } from "../utils/format.js";
import { selectCartItems, increaseQuantity, decreaseQuantity, removeFromCart } from "../redux/cartSlice.js";

const Cart = () => {
  const { user } = useApp();
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const items = useSelector(selectCartItems);

  const subtotal = items.reduce((sum, item) => {
    const product = item.product_id;
    if (!product) return sum;
    return sum + finalPrice(product) * item.quantity;
  }, 0);

  const totalItems = items.reduce((sum, item) => sum + item.quantity, 0);

  if (!user) {
    return (
      <Container style={{ maxWidth: "900px" }} className="px-4 py-5 text-center">
        <h4 className="fw-semibold text-navy mb-3">Sign in to view your cart</h4>
        <Link to="/login" className="btn btn-cta rounded-pill px-4 py-2">Sign In</Link>
      </Container>
    );
  }

  if (items.length === 0) {
    return (
      <Container style={{ maxWidth: "900px" }} className="px-4 py-5 text-center">
        <h4 className="fw-semibold text-navy mb-2">Your cart is empty</h4>
        <p className="text-muted mb-3">Looks like you haven't added anything yet.</p>
        <Link to="/products" className="btn btn-cta rounded-pill px-4 py-2">Continue Shopping</Link>
      </Container>
    );
  }

  return (
    <Container fluid="xl" className="px-3 py-4">
      <Row className="g-4">
        <Col lg={8}>
          <Card className="card-shadow border-0 p-4">
            <h4 className="fw-semibold text-navy border-bottom pb-3 mb-3">Shopping Cart</h4>

            <div className="d-flex flex-column">
              {items.map((item) => {
                const product = item.product_id;
                if (!product) return null;
                const price = finalPrice(product);

                return (
                  <div key={product._id} className="d-flex gap-3 py-3 border-bottom">
                    <Link to={`/product/${product._id}`} className="flex-shrink-0" style={{ width: "96px", height: "96px" }}>
                      <div className="product-thumb">
                        <img src={resolveImage(product.mainImage)} alt={product.name} />
                      </div>
                    </Link>
                    <div className="flex-grow-1 min-width-0">
                      <Link to={`/product/${product._id}`} className="fw-medium text-navy line-clamp-2 d-block">
                        {product.name}
                      </Link>
                      <p className={`small mt-1 mb-2 ${product.isAvailable ? "text-success" : "text-price"}`}>
                        {product.isAvailable ? "In Stock" : "Out of Stock"}
                      </p>
                      <div className="d-flex align-items-center gap-3">
                        <div className="d-flex align-items-center border rounded">
                          <button
                            onClick={() => dispatch(decreaseQuantity(product._id))}
                            className="btn btn-sm border-0"
                            disabled={item.quantity <= 1}
                          >
                            −
                          </button>
                          <span className="px-2 small">{item.quantity}</span>
                          <button
                            onClick={() => dispatch(increaseQuantity(product._id))}
                            className="btn btn-sm border-0"
                            disabled={item.quantity >= product.quantity}
                          >
                            +
                          </button>
                        </div>
                        <button
                          onClick={() => dispatch(removeFromCart(product._id))}
                          className="btn btn-link text-link p-0 small d-flex align-items-center gap-1"
                        >
                          <FiTrash2 size={14} /> Remove
                        </button>
                      </div>
                    </div>
                    <div className="text-end fw-semibold text-navy">{formatINR(price * item.quantity)}</div>
                  </div>
                );
              })}
            </div>
          </Card>
        </Col>

        <Col lg={4}>
          <Card className="card-shadow border-0 p-4">
            <p className="small mb-2">
              Subtotal ({totalItems} item{totalItems !== 1 ? "s" : ""}):{" "}
              <span className="fw-semibold text-price">{formatINR(subtotal)}</span>
            </p>
            <Button onClick={() => navigate("/checkout")} className="btn-cta rounded-pill w-100 mt-2 border">
              Proceed to Checkout
            </Button>
          </Card>
        </Col>
      </Row>
    </Container>
  );
};

export default Cart;
