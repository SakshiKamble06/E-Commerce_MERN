import React, { useEffect, useState } from "react";
import { Row, Col, Card } from "react-bootstrap";
import api from "../../api/axios.js";
import Loader from "../../components/Loader.jsx";
import { formatINR } from "../../utils/format.js";

const StatCard = ({ label, value, accent }) => (
  <Card className="card-shadow border-0 p-4 h-100">
    <p className="text-muted small mb-1">{label}</p>
    <h3 className="fw-bold mb-0" style={{ color: accent || "var(--navy)" }}>{value}</h3>
  </Card>
);

const AdminOverview = () => {
  const [stats, setStats] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    Promise.all([
      api.get("/api/products/getAllProducts", { params: { page: 1, limit: 500 } }),
      api.get("/api/orders/getAllOrders"),
      api.get("/api/users/getAllUsers"),
    ])
      .then(([products, orders, users]) => {
        const orderList = orders.data.orders || [];
        const revenue = orderList
          .filter((o) => o.paymentStatus === "paid" || o.paymentMethod === "cash_on_delivery")
          .reduce((sum, o) => sum + (o.totalAmount || 0), 0);

        setStats({
          products: products.data.count ?? (products.data.products || []).length,
          orders: orderList.length,
          pendingOrders: orderList.filter((o) => !["delivered", "cancelled"].includes(o.orderStatus)).length,
          users: users.data.count ?? (users.data.users || []).length,
          revenue,
        });
      })
      .finally(() => setLoading(false));
  }, []);

  if (loading) return <Loader label="Loading dashboard..." />;
  if (!stats) return null;

  return (
    <Row className="g-3">
      <Col xs={6} md={3}>
        <StatCard label="Total Products" value={stats.products} />
      </Col>
      <Col xs={6} md={3}>
        <StatCard label="Total Orders" value={stats.orders} accent="var(--link)" />
      </Col>
      <Col xs={6} md={3}>
        <StatCard label="Pending Orders" value={stats.pendingOrders} accent="#b45309" />
      </Col>
      <Col xs={6} md={3}>
        <StatCard label="Total Users" value={stats.users} accent="#166534" />
      </Col>
      <Col xs={12}>
        <StatCard label="Estimated Revenue (paid + COD orders)" value={formatINR(stats.revenue)} accent="var(--price)" />
      </Col>
    </Row>
  );
};

export default AdminOverview;
