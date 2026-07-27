import { useEffect, useState } from "react";
import Loader from "../components/Loader";

import { getAllUsers } from "../api/userApi";
import { getAllProducts } from "../api/productApi";
import { getAllOrders } from "../api/orderApi";
import { getAllBrands } from "../api/brandApi";
import { getAllCategories } from "../api/categoryApi";

const AdminDashboard = () => {
  const [loading, setLoading] = useState(true);

  const [stats, setStats] = useState({
    totalUsers: 0,
    totalCustomers: 0,
    totalVendors: 0,
    totalBrands: 0,
    totalCategories: 0,
    totalProducts: 0,
    totalOrders: 0,
    totalSales: 0,
    pendingOrders: 0,
    deliveredOrders: 0,
    cancelledOrders: 0,
    recentOrders: [],
  });

  useEffect(() => {
    fetchDashboard();
  }, []);

  const fetchDashboard = async () => {
    try {
      const [
        usersRes,
        productsRes,
        ordersRes,
        brandsRes,
        categoriesRes,
      ] = await Promise.all([
        getAllUsers(),
        getAllProducts(),
        getAllOrders(),
        getAllBrands(),
        getAllCategories(),
      ]);

      const users = usersRes.users || [];
      const products = productsRes.products || [];
      const orders = ordersRes.orders || [];
      const brands = brandsRes.brands || [];
      const categories = categoriesRes.categories || [];

      setStats({
        totalUsers: users.length,
        totalCustomers: users.filter((u) => u.role === "customer").length,
        totalVendors: users.filter((u) => u.role === "vendor").length,
        totalBrands: brands.length,
        totalCategories: categories.length,
        totalProducts: products.length,
        totalOrders: orders.length,
        totalSales: orders.reduce(
          (sum, order) => sum + (order.totalAmount || 0),
          0
        ),
        pendingOrders: orders.filter(
          (o) => o.orderStatus === "pending"
        ).length,
        deliveredOrders: orders.filter(
          (o) => o.orderStatus === "delivered"
        ).length,
        cancelledOrders: orders.filter(
          (o) => o.orderStatus === "cancelled"
        ).length,
        recentOrders: orders.slice(0, 5),
      });
    } catch (error) {
      console.log(error);
    } finally {
      setLoading(false);
    }
  };

  if (loading) return <Loader />;

  const cards = [
    { title: "Total Users", value: stats.totalUsers, icon: "👥" },
    { title: "Customers", value: stats.totalCustomers, icon: "🛒" },
    { title: "Vendors", value: stats.totalVendors, icon: "🏪" },
    { title: "Brands", value: stats.totalBrands, icon: "🏷️" },
    { title: "Categories", value: stats.totalCategories, icon: "📂" },
    { title: "Products", value: stats.totalProducts, icon: "📦" },
    { title: "Orders", value: stats.totalOrders, icon: "📝" },
    { title: "Total Sales", value: `₹${stats.totalSales}`, icon: "💰" },
  ];

  return (
    <div className="container-fluid">
      <h2 className="fw-bold mb-4">Admin Dashboard</h2>

      <div className="row">
        {cards.map((item, index) => (
          <div className="col-lg-3 col-md-4 col-sm-6 mb-4" key={index}>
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

      <div className="row mt-4">
        <div className="col-md-4">
          <div className="card shadow p-4">
            <h5>Order Status</h5>

            <p>
              Pending
              <span className="float-end">{stats.pendingOrders}</span>
            </p>

            <p>
              Delivered
              <span className="float-end">{stats.deliveredOrders}</span>
            </p>

            <p>
              Cancelled
              <span className="float-end">{stats.cancelledOrders}</span>
            </p>
          </div>
        </div>

        <div className="col-md-8">
          <div className="card shadow p-4">
            <h5>Recent Orders</h5>

            {stats.recentOrders.length === 0 ? (
              <p>No orders found.</p>
            ) : (
              stats.recentOrders.map((order) => (
                <div className="border-bottom py-2" key={order._id}>
                  <div className="d-flex justify-content-between">
                    <span>{order.user_id?.name || "Customer"}</span>
                    <span>₹{order.totalAmount}</span>
                  </div>

                  <small>Status: {order.orderStatus}</small>
                </div>
              ))
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default AdminDashboard;