import { useEffect, useState } from "react";

import { getMyProducts } from "../api/productApi";
import { getVendorOrders } from "../api/orderApi";
import Loader from "../components/Loader";

const VendorDashboard = () => {
const [stats, setStats] = useState({
  totalProducts: 0,
  activeProducts: 0,
  outOfStockProducts: 0,
  totalProductsSold: 0,
  totalOrders: 0,
  vendorRevenue: 0,
  recentOrders: [],
});

  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchStats();
  }, []);
const fetchStats = async () => {
  try {
    const [productsRes, ordersRes] = await Promise.all([
      getMyProducts(),
      getVendorOrders(),
    ]);

    const products = productsRes.products || [];
    const orders = ordersRes.orders || [];

    let revenue = 0;
    let sold = 0;

    orders.forEach((order) => {
      revenue += order.totalAmount || 0;

      order.products.forEach((item) => {
        if (item.vendor_id === undefined || item.vendor_id === null) return;

        sold += item.quantity;
      });
    });

    setStats({
      totalProducts: products.length,
      activeProducts: products.filter((p) => p.isAvailable).length,
      outOfStockProducts: products.filter((p) => p.quantity === 0).length,
      totalProductsSold: sold,
      totalOrders: orders.length,
      vendorRevenue: revenue,
      recentOrders: orders.slice(0, 5),
    });
  } catch (error) {
    console.log(error);
  } finally {
    setLoading(false);
  }
};
  const cards = [
    {
      title: "Total Products",
      value: stats.totalProducts,
      icon: "📦",
    },

    {
      title: "Active Products",
      value: stats.activeProducts,
      icon: "✅",
    },

    {
      title: "Out Of Stock",
      value: stats.outOfStockProducts,
      icon: "⚠️",
    },

    {
      title: "Products Sold",
      value: stats.totalProductsSold,
      icon: "🛒",
    },

    {
      title: "Total Orders",
      value: stats.totalOrders,
      icon: "📋",
    },

    {
      title: "Revenue",
      value: `₹${stats.vendorRevenue}`,
      icon: "💰",
    },
  ];

  return (
    <div className="container-fluid">
      <h2 className="fw-bold mb-4">Vendor Dashboard</h2>

      <div className="row">
        {cards.map((item, index) => (
          <div className="col-lg-4 col-md-6 mb-4" key={index}>
            <div className="card shadow border-0 p-4">
              <div className="d-flex justify-content-between align-items-center">
                <div>
                  <h6 className="text-muted">{item.title}</h6>

                  <h3 className="fw-bold">{item.value}</h3>
                </div>

                <h2>{item.icon}</h2>
              </div>
            </div>
          </div>
        ))}
      </div>

      <div className="card shadow p-4 mt-3">
        <h4 className="fw-bold mb-3">Recent Orders</h4>

        {stats.recentOrders?.length > 0 ? (
          stats.recentOrders.map((order) => (
            <div className="border-bottom py-3" key={order._id}>
              <div className="d-flex justify-content-between">
                <div>
                  <h6>{order.user_id?.name}</h6>

                  <small>
                    Order ID:
                    {order._id}
                  </small>
                </div>

                <div>
                  <h6>₹{order.totalAmount}</h6>

                  <span className="badge bg-warning">{order.orderStatus}</span>
                </div>
              </div>
            </div>
          ))
        ) : (
          <p className="text-muted">No recent orders found</p>
        )}
      </div>
    </div>
  );
};

export default VendorDashboard;
