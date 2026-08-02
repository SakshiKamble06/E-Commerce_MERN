import React, { useState } from "react";
import { Container, Nav } from "react-bootstrap";
import { FiBox, FiShoppingBag, FiPlusCircle } from "react-icons/fi";
import VendorProducts from "./vendor/VendorProducts.jsx";
import VendorOrders from "./vendor/VendorOrders.jsx";
import VendorCreateOrder from "./vendor/VendorCreateOrder.jsx";

const VendorDashboard = () => {
  const [tab, setTab] = useState("products");
  const [refreshKey, setRefreshKey] = useState(0);

  return (
    <Container fluid="xl" className="px-3 py-4">
      <span className="section-eyebrow">Vendor Panel</span>
      <h3 className="font-display fw-bold text-navy mb-1">Vendor Dashboard</h3>
      <p className="text-muted small mb-4">Manage your own products, create orders, and track sales.</p>

      <Nav variant="pills" activeKey={tab} onSelect={(k) => setTab(k)} className="mb-4 gap-2 flex-wrap">
        <Nav.Item>
          <Nav.Link eventKey="products" className={`d-flex align-items-center gap-2 ${tab === "products" ? "bg-navy text-white" : "text-navy"}`}>
            <FiBox size={15} /> My Products
          </Nav.Link>
        </Nav.Item>
        <Nav.Item>
          <Nav.Link eventKey="create-order" className={`d-flex align-items-center gap-2 ${tab === "create-order" ? "bg-navy text-white" : "text-navy"}`}>
            <FiPlusCircle size={15} /> Create Order
          </Nav.Link>
        </Nav.Item>
        <Nav.Item>
          <Nav.Link eventKey="orders" className={`d-flex align-items-center gap-2 ${tab === "orders" ? "bg-navy text-white" : "text-navy"}`}>
            <FiShoppingBag size={15} /> My Orders
          </Nav.Link>
        </Nav.Item>
      </Nav>

      {tab === "products" && <VendorProducts />}
      {tab === "create-order" && (
        <VendorCreateOrder
          onCreated={() => {
            setRefreshKey((k) => k + 1);
            setTab("orders");
          }}
        />
      )}
      {tab === "orders" && <VendorOrders key={refreshKey} />}
    </Container>
  );
};

export default VendorDashboard;
