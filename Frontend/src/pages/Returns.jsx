import React from "react";
import { Link } from "react-router-dom";
import { Container } from "react-bootstrap";

const Returns = () => (
  <Container style={{ maxWidth: "800px" }} className="px-4 py-5">
    <h2 className="fw-semibold text-navy mb-4">Returns & Refunds</h2>
    <ul className="text-secondary">
      <li className="mb-2">Products can be returned within 7 days of delivery if unopened.</li>
      <li className="mb-2">Refunds for prepaid (online) orders are issued back to the original payment method within 5–7 business days of us receiving the return.</li>
      <li className="mb-2">Cash on Delivery orders are refunded via bank transfer.</li>
      <li className="mb-2">To start a return, cancel/report the order from <Link to="/orders" className="text-link">Your Orders</Link>, or reach out via our <Link to="/contact" className="text-link">Help Center</Link>.</li>
    </ul>
  </Container>
);

export default Returns;
