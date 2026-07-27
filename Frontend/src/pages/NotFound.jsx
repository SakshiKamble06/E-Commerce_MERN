import React from "react";
import { Link } from "react-router-dom";
import { Container } from "react-bootstrap";

const NotFound = () => (
  <Container className="px-4 py-5 text-center">
    <h1 className="display-4 fw-bold text-navy">404</h1>
    <p className="text-secondary mb-4">We couldn't find the page you're looking for.</p>
    <Link to="/" className="btn btn-cta rounded-pill px-4 py-2">Back to Home</Link>
  </Container>
);

export default NotFound;
