import React, { useState } from "react";
import { Container, Nav } from "react-bootstrap";
import VendorProducts from "./vendor/VendorProducts.jsx";
import VendorOrders from "./vendor/VendorOrders.jsx";

const VendorDashboard = () => {
  const [tab, setTab] = useState("products");

  return (
    <Container fluid="xl" className="px-3 py-4">
      <h3 className="fw-semibold text-navy mb-1">Vendor Dashboard</h3>
      <p className="text-muted small mb-4">Manage your own products and view orders containing them.</p>

      <Nav variant="pills" activeKey={tab} onSelect={(k) => setTab(k)} className="mb-4 gap-2">
        <Nav.Item>
          <Nav.Link eventKey="products" className={tab === "products" ? "bg-navy text-white" : "text-navy"}>
            My Products
          </Nav.Link>
        </Nav.Item>
        <Nav.Item>
          <Nav.Link eventKey="orders" className={tab === "orders" ? "bg-navy text-white" : "text-navy"}>
            My Orders
          </Nav.Link>
        </Nav.Item>
      </Nav>

      {tab === "products" && <VendorProducts />}
      {tab === "orders" && <VendorOrders />}
    </Container>
  );
};

export default VendorDashboard;
