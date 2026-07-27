import React from "react";
import { Container } from "react-bootstrap";

const Shipping = () => (
  <Container style={{ maxWidth: "800px" }} className="px-4 py-5">
    <h2 className="fw-semibold text-navy mb-4">Shipping Info</h2>
    <ul className="text-secondary">
      <li className="mb-2">Orders are processed within 1–2 business days.</li>
      <li className="mb-2">Standard delivery takes 3–7 business days depending on your location.</li>
      <li className="mb-2">You'll get an email confirmation as soon as your order ships.</li>
      <li className="mb-2">Cash on Delivery is available on all orders.</li>
      <li className="mb-2">Track the status of any order any time from <b>Your Orders</b>.</li>
    </ul>
  </Container>
);

export default Shipping;
