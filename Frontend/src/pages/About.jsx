import React from "react";
import { Link } from "react-router-dom";
import { Container } from "react-bootstrap";

const About = () => (
  <Container style={{ maxWidth: "800px" }} className="px-4 py-5">
    <h2 className="fw-semibold text-navy mb-4">About PureGlow</h2>
    <p className="text-secondary">
      PureGlow started with a simple idea: skin and hair care shouldn't need a
      chemistry degree to understand. Every product in our catalog is built
      around a short, honest ingredient list — cold-pressed oils, botanical
      extracts, and gentle actives, without the fillers.
    </p>
    <p className="text-secondary">
      We work directly with small-batch producers to source ingredients, and
      we test every formula ourselves before it reaches our shelves. No
      product ships until we'd genuinely recommend it to a friend.
    </p>
    <p className="text-secondary">
      Have a question about an ingredient, a formula, or an order? Our{" "}
      <Link to="/contact" className="text-link">Help Center</Link> is the fastest
      way to reach us.
    </p>
  </Container>
);

export default About;
