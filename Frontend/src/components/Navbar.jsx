import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { Container, Form, InputGroup, Button, Dropdown, Badge } from "react-bootstrap";
import { FiSearch, FiShoppingCart, FiMenu, FiX } from "react-icons/fi";
import { useApp } from "../context/AppContext.jsx";

const Navbar = () => {
  const { user, logout, cartCount, categories } = useApp();
  const [query, setQuery] = useState("");
  const [mobileOpen, setMobileOpen] = useState(false);
  const navigate = useNavigate();

  const handleSearch = (e) => {
    e.preventDefault();
    if (query.trim()) {
      navigate(`/search?q=${encodeURIComponent(query.trim())}`);
      setMobileOpen(false);
    }
  };

  return (
    <header className="sticky-top">
      {/* Top bar */}
      <div className="bg-navy">
        <Container fluid="xl" className="d-flex align-items-center gap-2 py-2 px-3">
          <button
            className="btn text-white d-md-none p-2 ms-n1 border-0"
            aria-label="Open menu"
            onClick={() => setMobileOpen((o) => !o)}
          >
            {mobileOpen ? <FiX size={22} /> : <FiMenu size={22} />}
          </button>

          <Link to="/" className="d-flex align-items-center px-2 py-1 rounded nav-hover-outline text-white flex-shrink-0">
            <span className="fs-4 fw-bold">PureGlow</span>
          </Link>

          <div className="d-none d-sm-flex flex-column px-2 py-1 rounded nav-hover-outline lh-sm text-white">
            <span className="text-secondary" style={{ fontSize: "11px" }}>Deliver to</span>
            <span className="fw-semibold" style={{ fontSize: "14px" }}>Mumbai 400001</span>
          </div>

          <Form onSubmit={handleSearch} className="flex-grow-1 mx-2">
            <InputGroup>
              <Form.Control
                type="text"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search natural oils, serums, lotions..."
                aria-label="Search products"
              />
              <Button type="submit" className="btn-amazon-accent border-0" aria-label="Search">
                <FiSearch size={20} />
              </Button>
            </InputGroup>
          </Form>

          <Dropdown align="end" className="d-none d-md-block">
            <Dropdown.Toggle
              as="button"
              className="btn text-white text-start rounded nav-hover-outline lh-sm border-0 bg-transparent px-3 py-1"
              style={{ boxShadow: "none" }}
            >
              <div className="text-secondary" style={{ fontSize: "11px" }}>
                {user ? `Hello, ${user.name.split(" ")[0]}` : "Hello, sign in"}
              </div>
              <div className="fw-semibold" style={{ fontSize: "14px" }}>Account & Lists</div>
            </Dropdown.Toggle>
            <Dropdown.Menu style={{ minWidth: "220px" }}>
              {user ? (
                <>
                  <Dropdown.Item as={Link} to="/profile">Your Profile</Dropdown.Item>
                  <Dropdown.Item as={Link} to="/orders">Your Orders</Dropdown.Item>
                  {user.role === "admin" && (
                    <Dropdown.Item as={Link} to="/admin">Admin Dashboard</Dropdown.Item>
                  )}
                  {(user.role === "vendor" || user.role === "admin") && (
                    <Dropdown.Item as={Link} to="/vendor">Vendor Dashboard</Dropdown.Item>
                  )}
                  <Dropdown.Divider />
                  <Dropdown.Item onClick={logout}>Sign Out</Dropdown.Item>
                </>
              ) : (
                <>
                  <div className="px-3 py-2">
                    <Link to="/login" className="btn btn-cta w-100 btn-sm">Sign In</Link>
                  </div>
                  <Dropdown.Item as={Link} to="/register" className="text-link">
                    New customer? Start here.
                  </Dropdown.Item>
                </>
              )}
            </Dropdown.Menu>
          </Dropdown>

          <Link to="/orders" className="d-none d-md-block px-3 py-1 rounded nav-hover-outline text-white lh-sm">
            <div className="text-secondary" style={{ fontSize: "11px" }}>Returns</div>
            <div className="fw-semibold" style={{ fontSize: "14px" }}>& Orders</div>
          </Link>

          <Link to="/cart" className="d-flex align-items-end gap-1 px-2 py-1 rounded nav-hover-outline text-white position-relative">
            <span className="position-relative">
              <FiShoppingCart size={28} />
              <Badge bg="" className="btn-amazon-accent position-absolute top-0 start-100 translate-middle rounded-pill" style={{ fontSize: "11px" }}>
                {cartCount}
              </Badge>
            </span>
            <span className="d-none d-sm-inline fw-semibold pb-1">Cart</span>
          </Link>
        </Container>
      </div>

      {/* Category strip */}
      <nav className={`bg-navy-light small ${mobileOpen ? "d-block" : "d-none d-md-block"}`}>
        <Container fluid="xl" className="d-flex flex-column flex-md-row align-items-md-center gap-md-4 py-2 px-3 overflow-auto">
          <Link to="/products" className="text-white text-decoration-none py-1" onClick={() => setMobileOpen(false)}>
            All Products
          </Link>
          {categories.map((cat) => (
            <Link
              key={cat._id}
              to={`/category/${cat._id}`}
              className="text-white text-decoration-none py-1 text-nowrap"
              onClick={() => setMobileOpen(false)}
            >
              {cat.categoryName}
            </Link>
          ))}
          {!user && (
            <Link to="/login" className="d-md-none text-white text-decoration-none py-1 border-top border-secondary mt-1 pt-2">
              Sign In
            </Link>
          )}
        </Container>
      </nav>
    </header>
  );
};

export default Navbar;
