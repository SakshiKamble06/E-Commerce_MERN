import React, { useState } from "react";
import { Container } from "react-bootstrap";
import {
  FiGrid,
  FiBox,
  FiTag,
  FiAward,
  FiShoppingBag,
  FiUsers,
  FiStar,
  FiMenu,
  FiX,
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
  const [sidebarOpen, setSidebarOpen] = useState(false);

  const ActiveComponent = TABS.find((t) => t.key === tab)?.component || AdminOverview;

  return (
    <div className="d-flex" style={{ minHeight: "calc(100vh - 56px)" }}>
      {/* Sidebar */}
      <aside
        className={`admin-sidebar text-white p-3 ${sidebarOpen ? "d-flex" : "d-none"} d-lg-flex flex-column position-fixed position-lg-sticky top-0 start-0`}
        style={{ zIndex: 1030, height: "100vh" }}
      >
        <div className="d-flex align-items-center justify-content-between mb-4">
          <div>
            <span className="fs-4 font-display fw-bold">PureGlow</span>
            <div className="small text-gold">Admin Panel</div>
          </div>
          <button className="btn btn-sm text-white d-lg-none border-0" onClick={() => setSidebarOpen(false)}>
            <FiX size={20} />
          </button>
        </div>

        <div className="d-flex align-items-center gap-2 mb-4 pb-3 border-bottom border-secondary">
          <img
            src="https://cdn-icons-png.flaticon.com/512/149/149071.png"
            width={38}
            height={38}
            className="rounded-circle"
            alt="Admin"
          />
          <div className="lh-sm">
            <div className="fw-semibold small">{user?.name || "Admin"}</div>
            <div className="text-secondary" style={{ fontSize: "11px" }}>{user?.email}</div>
          </div>
        </div>

        <nav className="d-flex flex-column gap-1 flex-grow-1">
          {TABS.map((t) => {
            const Icon = t.icon;
            return (
              <button
                key={t.key}
                className={`nav-link-item ${tab === t.key ? "active" : ""}`}
                onClick={() => {
                  setTab(t.key);
                  setSidebarOpen(false);
                }}
              >
                <Icon size={17} />
                {t.label}
              </button>
            );
          })}
        </nav>
      </aside>

      {sidebarOpen && (
        <div
          className="position-fixed top-0 start-0 w-100 h-100 d-lg-none"
          style={{ background: "rgba(0,0,0,.4)", zIndex: 1020 }}
          onClick={() => setSidebarOpen(false)}
        />
      )}

      {/* Content */}
      <div className="flex-grow-1" style={{ minWidth: 0 }}>
        <div className="d-flex d-lg-none align-items-center gap-2 bg-white border-bottom p-3">
          <button className="btn btn-sm btn-outline-secondary" onClick={() => setSidebarOpen(true)}>
            <FiMenu size={18} />
          </button>
          <span className="fw-semibold text-navy">Admin Dashboard</span>
        </div>

        <Container fluid className="px-3 px-lg-4 py-4">
          <h3 className="font-display fw-bold text-navy mb-1 d-none d-lg-block">
            {TABS.find((t) => t.key === tab)?.label}
          </h3>
          <p className="text-muted small mb-4 d-none d-lg-block">
            Manage your catalog, orders, users, and customer reviews.
          </p>

          <ActiveComponent />
        </Container>
      </div>
    </div>
  );
};

export default AdminDashboard;
