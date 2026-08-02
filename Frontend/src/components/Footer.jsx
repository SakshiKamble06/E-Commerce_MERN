import React, { useState } from "react";
import { Link } from "react-router-dom";
import { toast } from "react-toastify";
import { Container, Row, Col, Form, Button } from "react-bootstrap";
import { FiFacebook, FiInstagram, FiTwitter, FiMail, FiTruck, FiShield, FiRotateCcw } from "react-icons/fi";

const Footer = () => {
  const [email, setEmail] = useState("");

  const handleSubscribe = (e) => {
    e.preventDefault();
    if (!email.trim() || !/^\S+@\S+\.\S+$/.test(email)) {
      toast.error("Please enter a valid email address");
      return;
    }
    toast.success("You're subscribed! Look out for 15% off in your inbox.");
    setEmail("");
  };

  return (
    <footer className="mt-5 bg-navy-light text-white">
      {/* Trust strip */}
      <div className="bg-blush">
        <Container style={{ maxWidth: "1100px" }} className="py-4">
          <Row className="g-3 text-center text-navy">
            <Col xs={12} sm={4} className="d-flex align-items-center justify-content-center gap-2">
              <FiTruck size={20} className="text-gold" />
              <span className="small fw-semibold">Free shipping over ₹999</span>
            </Col>
            <Col xs={12} sm={4} className="d-flex align-items-center justify-content-center gap-2">
              <FiRotateCcw size={20} className="text-gold" />
              <span className="small fw-semibold">Easy 7-day returns</span>
            </Col>
            <Col xs={12} sm={4} className="d-flex align-items-center justify-content-center gap-2">
              <FiShield size={20} className="text-gold" />
              <span className="small fw-semibold">100% natural ingredients</span>
            </Col>
          </Row>
        </Container>
      </div>

      {/* Newsletter subscribe */}
      <div className="newsletter-box">
        <Container style={{ maxWidth: "900px" }} className="py-5 text-center">
          <span className="section-eyebrow" style={{ color: "var(--gold-light)" }}>Stay in the glow</span>
          <h3 className="font-display fw-bold mt-2 mb-2">Subscribe &amp; get 15% off your first order</h3>
          <p className="text-light small mb-4 opacity-75">
            Skincare tips, new launches, and members-only offers — straight to your inbox.
          </p>
          <Form onSubmit={handleSubscribe} className="d-flex justify-content-center">
            <div className="d-flex w-100" style={{ maxWidth: "440px" }}>
              <Form.Control
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Enter your email"
                aria-label="Email address"
              />
              <Button type="submit" className="btn-cta border-0 px-4 fw-semibold d-flex align-items-center gap-2">
                <FiMail size={16} /> Subscribe
              </Button>
            </div>
          </Form>
        </Container>
      </div>

      <Container style={{ maxWidth: "1100px" }} className="py-5">
        <Row className="g-4 small">
          <Col xs={12} sm={6} md={3}>
            <span className="fs-3 font-display fw-bold d-block mb-2">PureGlow</span>
            <p className="text-secondary small mb-3">
              Naturally sourced skin &amp; hair care — cold-pressed oils, botanical serums, and honest ingredients.
            </p>
            <div className="d-flex gap-2">
              <a href="https://facebook.com" target="_blank" rel="noreferrer" className="footer-social-icon text-white" aria-label="Facebook">
                <FiFacebook size={16} />
              </a>
              <a href="https://instagram.com" target="_blank" rel="noreferrer" className="footer-social-icon text-white" aria-label="Instagram">
                <FiInstagram size={16} />
              </a>
              <a href="https://twitter.com" target="_blank" rel="noreferrer" className="footer-social-icon text-white" aria-label="Twitter">
                <FiTwitter size={16} />
              </a>
            </div>
          </Col>
          <Col xs={6} sm={3} md={3}>
            <h6 className="fw-semibold mb-3 text-gold">Get to Know Us</h6>
            <ul className="list-unstyled text-secondary d-flex flex-column gap-2">
              <li><Link to="/about" className="text-secondary hover-underline">About PureGlow</Link></li>
              <li><Link to="/about" className="text-secondary hover-underline">Careers</Link></li>
              <li><Link to="/contact" className="text-secondary hover-underline">Contact Us</Link></li>
            </ul>
          </Col>
          <Col xs={6} sm={3} md={3}>
            <h6 className="fw-semibold mb-3 text-gold">Make Money with Us</h6>
            <ul className="list-unstyled text-secondary d-flex flex-column gap-2">
              <li><Link to="/register" className="text-secondary hover-underline">Sell on PureGlow</Link></li>
              <li><Link to="/contact" className="text-secondary hover-underline">Become an Affiliate</Link></li>
            </ul>
          </Col>
          <Col xs={12} sm={6} md={3}>
            <h6 className="fw-semibold mb-3 text-gold">Let Us Help You</h6>
            <ul className="list-unstyled text-secondary d-flex flex-column gap-2">
              <li><Link to="/orders" className="text-secondary hover-underline">Your Orders</Link></li>
              <li><Link to="/shipping" className="text-secondary hover-underline">Shipping Info</Link></li>
              <li><Link to="/returns" className="text-secondary hover-underline">Returns &amp; Refunds</Link></li>
              <li><Link to="/contact" className="text-secondary hover-underline">Help Center</Link></li>
            </ul>
          </Col>
        </Row>
      </Container>

      <button
        onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
        className="w-100 btn bg-navy-lighter text-white rounded-0 py-2 small border-0"
      >
        Back to top
      </button>

      <div className="border-top border-secondary text-center small text-secondary py-3">
        © {new Date().getFullYear()} PureGlow. This is a demo store built for learning purposes.
      </div>
    </footer>
  );
};

export default Footer;
