import React from "react";
import { Link } from "react-router-dom";
import { Container, Row, Col } from "react-bootstrap";

const Footer = () => {
  return (
    <footer className="mt-5 bg-navy-light text-white">
      <button
        onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
        className="w-100 btn bg-navy-lighter text-white rounded-0 py-3 small border-0"
      >
        Back to top
      </button>

      <Container style={{ maxWidth: "1000px" }} className="py-5">
        <Row className="g-4 small">
          <Col xs={6} sm={3}>
            <h6 className="fw-semibold mb-3">Get to Know Us</h6>
            <ul className="list-unstyled text-secondary d-flex flex-column gap-2">
              <li><Link to="/about" className="text-secondary hover-underline">About PureGlow</Link></li>
              <li><Link to="/about" className="text-secondary hover-underline">Careers</Link></li>
              <li><Link to="/contact" className="text-secondary hover-underline">Contact Us</Link></li>
            </ul>
          </Col>
          <Col xs={6} sm={3}>
            <h6 className="fw-semibold mb-3">Connect with Us</h6>
            <ul className="list-unstyled text-secondary d-flex flex-column gap-2">
              <li>
                <a href="https://facebook.com" target="_blank" rel="noreferrer" className="text-secondary hover-underline">
                  Facebook
                </a>
              </li>
              <li>
                <a href="https://instagram.com" target="_blank" rel="noreferrer" className="text-secondary hover-underline">
                  Instagram
                </a>
              </li>
              <li>
                <a href="https://twitter.com" target="_blank" rel="noreferrer" className="text-secondary hover-underline">
                  Twitter
                </a>
              </li>
            </ul>
          </Col>
          <Col xs={6} sm={3}>
            <h6 className="fw-semibold mb-3">Make Money with Us</h6>
            <ul className="list-unstyled text-secondary d-flex flex-column gap-2">
              <li><Link to="/register" className="text-secondary hover-underline">Sell on PureGlow</Link></li>
              <li><Link to="/contact" className="text-secondary hover-underline">Become an Affiliate</Link></li>
            </ul>
          </Col>
          <Col xs={6} sm={3}>
            <h6 className="fw-semibold mb-3">Let Us Help You</h6>
            <ul className="list-unstyled text-secondary d-flex flex-column gap-2">
              <li><Link to="/orders" className="text-secondary hover-underline">Your Orders</Link></li>
              <li><Link to="/shipping" className="text-secondary hover-underline">Shipping Info</Link></li>
              <li><Link to="/returns" className="text-secondary hover-underline">Returns & Refunds</Link></li>
              <li><Link to="/contact" className="text-secondary hover-underline">Help Center</Link></li>
            </ul>
          </Col>
        </Row>
      </Container>

      <div className="border-top border-secondary text-center small text-secondary py-3">
        © {new Date().getFullYear()} PureGlow. This is a demo store built for learning purposes.
      </div>
    </footer>
  );
};

export default Footer;
