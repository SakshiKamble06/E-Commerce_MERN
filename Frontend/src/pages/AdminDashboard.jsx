import React, { useState } from "react";
import { Container, Nav } from "react-bootstrap";
import {
  FiGrid,
  FiBox,
  FiTag,
  FiAward,
  FiShoppingBag,
  FiUsers,
  FiStar,
} from "react-icons/fi";
import AdminOverview from "./admin/AdminOverview.jsx";
import AdminProducts from "./admin/AdminProducts.jsx";
import AdminCategories from "./admin/AdminCategories.jsx";
import AdminBrands from "./admin/AdminBrands.jsx";
import AdminOrders from "./admin/AdminOrders.jsx";
import AdminUsers from "./admin/AdminUsers.jsx";
import AdminReviews from "./admin/AdminReviews.jsx";
import { useApp } from "../context/AppContext.jsx";

const TABS = [
  { key: "overview", label: "Overview", icon: FiGrid, component: AdminOverview },
  { key: "products", label: "Products", icon: FiBox, component: AdminProducts },
  { key: "categories", label: "Categories", icon: FiTag, component: AdminCategories },
  { key: "brands", label: "Brands", icon: FiAward, component: AdminBrands },
  { key: "orders", label: "Orders", icon: FiShoppingBag, component: AdminOrders },
  { key: "users", label: "Users", icon: FiUsers, component: AdminUsers },
  { key: "reviews", label: "Reviews", icon: FiStar, component: AdminReviews },
];

const AdminDashboard = () => {
  const { user } = useApp();
  const [tab, setTab] = useState("overview");

  const ActiveComponent = TABS.find((t) => t.key === tab)?.component || AdminOverview;

  return (
    <Container fluid="xl" className="px-3 py-4">
      <span className="section-eyebrow">Admin Panel</span>
      <h3 className="font-display fw-bold text-navy mb-1">
        {user?.name ? `Welcome, ${user.name}` : "Admin Dashboard"}
      </h3>
      <p className="text-muted small mb-4">
        Manage your catalog, orders, users, and customer reviews.
      </p>

      <Nav
        variant="pills"
        activeKey={tab}
        onSelect={(k) => setTab(k)}
        className="mb-4 gap-2 flex-wrap"
      >
        {TABS.map((t) => {
          const Icon = t.icon;
          return (
            <Nav.Item key={t.key}>
              <Nav.Link
                eventKey={t.key}
                className={`d-flex align-items-center gap-2 ${
                  tab === t.key ? "bg-navy text-white" : "text-navy"
                }`}
              >
                <Icon size={15} /> {t.label}
              </Nav.Link>
            </Nav.Item>
          );
        })}
      </Nav>

      <ActiveComponent />
    </Container>
  );
};

export default AdminDashboard;
