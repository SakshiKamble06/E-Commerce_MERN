import React, { useState } from "react";
import { Container, Nav } from "react-bootstrap";
import AdminOverview from "./admin/AdminOverview.jsx";
import AdminProducts from "./admin/AdminProducts.jsx";
import AdminCategories from "./admin/AdminCategories.jsx";
import AdminBrands from "./admin/AdminBrands.jsx";
import AdminOrders from "./admin/AdminOrders.jsx";
import AdminUsers from "./admin/AdminUsers.jsx";

const TABS = [
  { key: "overview", label: "Overview" },
  { key: "products", label: "Products" },
  { key: "categories", label: "Categories" },
  { key: "brands", label: "Brands" },
  { key: "orders", label: "Orders" },
  { key: "users", label: "Users" },
];

const AdminDashboard = () => {
  const [tab, setTab] = useState("overview");

  return (
    <Container fluid="xl" className="px-3 py-4">
      <h3 className="fw-semibold text-navy mb-1">Admin Dashboard</h3>
      <p className="text-muted small mb-4">Manage your catalog, orders, and users.</p>

      <Nav variant="pills" activeKey={tab} onSelect={(k) => setTab(k)} className="mb-4 flex-nowrap overflow-auto gap-2">
        {TABS.map((t) => (
          <Nav.Item key={t.key}>
            <Nav.Link eventKey={t.key} className={tab === t.key ? "bg-navy text-white" : "text-navy"}>
              {t.label}
            </Nav.Link>
          </Nav.Item>
        ))}
      </Nav>

      {tab === "overview" && <AdminOverview />}
      {tab === "products" && <AdminProducts />}
      {tab === "categories" && <AdminCategories />}
      {tab === "brands" && <AdminBrands />}
      {tab === "orders" && <AdminOrders />}
      {tab === "users" && <AdminUsers />}
    </Container>
  );
};

export default AdminDashboard;
