import React from "react";
import { Link } from "react-router-dom";
import { Container, Row, Col, Card } from "react-bootstrap";
import { FiHeart } from "react-icons/fi";
import ProductCard from "../components/ProductCard.jsx";
import { useApp } from "../context/AppContext.jsx";

const Wishlist = () => {
  const { wishlist } = useApp();

  if (wishlist.length === 0) {
    return (
      <Container style={{ maxWidth: "700px" }} className="px-4 py-5 text-center">
        <FiHeart size={48} className="text-gold mb-3" />
        <h4 className="fw-semibold text-navy mb-2">Your wishlist is empty</h4>
        <p className="text-muted mb-3">Tap the heart on any product to save it here for later.</p>
        <Link to="/products" className="btn btn-cta rounded-pill px-4 py-2">Explore Products</Link>
      </Container>
    );
  }

  return (
    <Container fluid="xl" className="px-3 py-4">
      <Card className="card-shadow border-0 p-4">
        <h4 className="fw-semibold text-navy border-bottom pb-3 mb-3">
          Your Wishlist <span className="text-muted small fw-normal">({wishlist.length} items)</span>
        </h4>
        <Row className="g-3">
          {wishlist.map((product) => (
            <Col key={product._id} xs={6} sm={4} md={3} xl={2} lg={3}>
              <ProductCard product={product} />
            </Col>
          ))}
        </Row>
      </Card>
    </Container>
  );
};

export default Wishlist;
