import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useSelector } from "react-redux";
import { Container, Form, Dropdown } from "react-bootstrap";
import { FiSearch, FiShoppingCart, FiMenu, FiX, FiUser, FiHeart, FiChevronDown } from "react-icons/fi";
import { FaLeaf } from "react-icons/fa";
import { useApp } from "../context/AppContext.jsx";
import { selectCartCount } from "../redux/cartSlice.js";

const NAV_GROUPS = ["Face", "Hair", "Body"];

const Navbar = () => {
  const { user, logout, wishlistCount, categories } = useApp();
  const cartCount = useSelector(selectCartCount);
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

  const groupedCategories = (groupName) =>
    categories.filter((c) =>
      (c.categoryName || "").toLowerCase().includes(groupName.toLowerCase())
    );

  return (
    <header className="sticky-top">
      {/* Announcement bar */}
      <div className="announcement-bar text-center text-white small py-2 px-3">
        <FaLeaf className="me-2" style={{ verticalAlign: "-2px" }} />
        Free Shipping on Orders Above ₹999 &nbsp;|&nbsp; 100% Natural &amp; Cruelty Free
      </div>

      {/* Main navbar */}
      <div className="bg-cream border-bottom">
        <Container fluid="xl" className="d-flex align-items-center gap-3 py-3 px-3">
          <button
            className="btn text-navy d-lg-none p-2 ms-n1 border-0"
            aria-label="Open menu"
            onClick={() => setMobileOpen((o) => !o)}
          >
            {mobileOpen ? <FiX size={24} /> : <FiMenu size={24} />}
          </button>

          <Link to="/" className="d-flex flex-column text-decoration-none flex-shrink-0">
            <span className="font-display fw-bold text-navy" style={{ fontSize: "26px", letterSpacing: "1px" }}>
              PureGlow
            </span>
            <span className="text-gold text-uppercase" style={{ fontSize: "9px", letterSpacing: "2px" }}>
              Natural Skincare
            </span>
          </Link>

          {/* Center nav links */}
          <nav className="d-none d-lg-flex align-items-center gap-4 ms-3">
            <Link to="/" className="navlink-item">Home</Link>

            <Dropdown>
              <Dropdown.Toggle as="span" className="navlink-item d-flex align-items-center gap-1" role="button">
                Shop <FiChevronDown size={12} />
              </Dropdown.Toggle>
              <Dropdown.Menu>
                <Dropdown.Item as={Link} to="/products">All Products</Dropdown.Item>
                {categories.map((cat) => (
                  <Dropdown.Item as={Link} key={cat._id} to={`/category/${cat._id}`}>
                    {cat.categoryName}
                  </Dropdown.Item>
                ))}
              </Dropdown.Menu>
            </Dropdown>

            {NAV_GROUPS.map((group) => {
              const items = groupedCategories(group);
              return (
                <Dropdown key={group}>
                  <Dropdown.Toggle as="span" className="navlink-item d-flex align-items-center gap-1" role="button">
                    {group} <FiChevronDown size={12} />
                  </Dropdown.Toggle>
                  <Dropdown.Menu>
                    {items.length > 0 ? (
                      items.map((cat) => (
                        <Dropdown.Item as={Link} key={cat._id} to={`/category/${cat._id}`}>
                          {cat.categoryName}
                        </Dropdown.Item>
                      ))
                    ) : (
                      <Dropdown.Item as={Link} to="/products">Shop {group}</Dropdown.Item>
                    )}
                  </Dropdown.Menu>
                </Dropdown>
              );
            })}

            <Link to="/products" className="navlink-item">Brands</Link>
          </nav>

          <div className="flex-grow-1" />

          {/* Search */}
          <Form onSubmit={handleSearch} className="d-none d-md-block" style={{ width: "260px" }}>
            <div className="search-pill">
              <input
                type="text"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search for products..."
                aria-label="Search products"
              />
              <button type="submit" aria-label="Search">
                <FiSearch size={17} />
              </button>
            </div>
          </Form>

          {/* Icons */}
          <div className="d-flex align-items-center gap-3">
            <Dropdown align="end">
              <Dropdown.Toggle as="button" className="icon-btn" aria-label="Account">
                <FiUser size={20} />
              </Dropdown.Toggle>
              <Dropdown.Menu style={{ minWidth: "200px" }}>
                {user ? (
                  <>
                    <div className="px-3 py-1 text-muted small">Hello, {user.name.split(" ")[0]}</div>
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

            <Link to="/wishlist" className="icon-btn position-relative" aria-label="Wishlist">
              <FiHeart size={20} />
              {wishlistCount > 0 && <span className="icon-badge">{wishlistCount}</span>}
            </Link>

            <Link to="/cart" className="icon-btn position-relative" aria-label="Cart">
              <FiShoppingCart size={20} />
              {cartCount > 0 && <span className="icon-badge">{cartCount}</span>}
            </Link>
          </div>
        </Container>

        {/* Mobile search */}
        <Container fluid="xl" className="d-md-none px-3 pb-3">
          <Form onSubmit={handleSearch}>
            <div className="search-pill">
              <input
                type="text"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search for products..."
                aria-label="Search products"
              />
              <button type="submit" aria-label="Search">
                <FiSearch size={17} />
              </button>
            </div>
          </Form>
        </Container>
      </div>

      {/* Mobile menu */}
      {mobileOpen && (
        <nav className="bg-cream border-bottom d-lg-none">
          <Container fluid="xl" className="d-flex flex-column py-2 px-3">
            <Link to="/" className="mobile-nav-link" onClick={() => setMobileOpen(false)}>Home</Link>
            <Link to="/products" className="mobile-nav-link" onClick={() => setMobileOpen(false)}>All Products</Link>
            {categories.map((cat) => (
              <Link
                key={cat._id}
                to={`/category/${cat._id}`}
                className="mobile-nav-link"
                onClick={() => setMobileOpen(false)}
              >
                {cat.categoryName}
              </Link>
            ))}
            <Link to="/wishlist" className="mobile-nav-link" onClick={() => setMobileOpen(false)}>Wishlist</Link>
            {!user && (
              <Link to="/login" className="mobile-nav-link" onClick={() => setMobileOpen(false)}>
                Sign In
              </Link>
            )}
          </Container>
        </nav>
      )}
    </header>
  );
};

export default Navbar;
