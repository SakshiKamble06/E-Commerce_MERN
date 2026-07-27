import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { toast } from "react-toastify";
import { Container, Card, Badge } from "react-bootstrap";
import api from "../api/axios.js";
import Loader from "../components/Loader.jsx";
import { formatINR, resolveImage } from "../utils/format.js";

const STATUS_VARIANT = {
  placed: "primary",
  confirmed: "primary",
  processing: "warning",
  shipped: "info",
  out_for_delivery: "info",
  delivered: "success",
  cancelled: "danger",
};

const MyOrders = () => {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);

  const load = () => {
    setLoading(true);
    api
      .get("/api/orders/getMyOrders")
      .then(({ data }) => setOrders(data.orders || []))
      .catch(() => setOrders([]))
      .finally(() => setLoading(false));
  };

  useEffect(() => {
    load();
  }, []);

  const cancelOrder = async (id) => {
    if (!window.confirm("Cancel this order?")) return;
    try {
      await api.put(`/api/orders/cancelOrder/${id}`);
      toast.success("Order cancelled");
      load();
    } catch (error) {
      toast.error(error?.response?.data?.message || "Could not cancel order");
    }
  };

  if (loading) return <Loader label="Loading your orders..." />;

  if (orders.length === 0) {
    return (
      <Container style={{ maxWidth: "900px" }} className="px-4 py-5 text-center">
        <h4 className="fw-semibold text-navy mb-2">No orders yet</h4>
        <Link to="/products" className="text-link hover-underline">Start shopping</Link>
      </Container>
    );
  }

  return (
    <Container style={{ maxWidth: "1000px" }} className="px-3 py-4">
      <h4 className="fw-semibold text-navy mb-3">Your Orders</h4>
      <div className="d-flex flex-column gap-3">
        {orders.map((order) => (
          <Card key={order._id} className="card-shadow border-0 p-3">
            <div className="d-flex flex-wrap align-items-center justify-content-between gap-2 border-bottom pb-3 mb-3 small">
              <div className="d-flex gap-4">
                <div>
                  <p className="text-muted mb-0" style={{ fontSize: "11px" }}>Order Placed</p>
                  <p className="mb-0">{new Date(order.orderDate).toLocaleDateString()}</p>
                </div>
                <div>
                  <p className="text-muted mb-0" style={{ fontSize: "11px" }}>Total</p>
                  <p className="fw-medium text-price mb-0">{formatINR(order.totalAmount)}</p>
                </div>
                <div>
                  <p className="text-muted mb-0" style={{ fontSize: "11px" }}>Payment</p>
                  <p className="text-capitalize mb-0">{order.paymentMethod.replace(/_/g, " ")} · {order.paymentStatus}</p>
                </div>
              </div>
              <Badge bg={STATUS_VARIANT[order.orderStatus] || "secondary"} className="text-capitalize rounded-pill px-3 py-2">
                {order.orderStatus.replace(/_/g, " ")}
              </Badge>
            </div>

            <div className="d-flex flex-column gap-3">
              {order.products.map((item) => (
                <div key={item.product_id} className="d-flex align-items-center gap-3">
                  <img
                    src={resolveImage(item.productImage)}
                    alt={item.productName}
                    style={{ width: "56px", height: "56px", objectFit: "contain" }}
                    className="bg-light rounded"
                  />
                  <div className="small flex-grow-1">
                    <p className="line-clamp-1 mb-0">{item.productName}</p>
                    <p className="text-muted mb-0" style={{ fontSize: "12px" }}>
                      Qty: {item.quantity} × {formatINR(item.finalPrice)}
                    </p>
                  </div>
                </div>
              ))}
            </div>

            {!["delivered", "cancelled"].includes(order.orderStatus) && (
              <button onClick={() => cancelOrder(order._id)} className="btn btn-link text-link p-0 small mt-3 text-start">
                Cancel Order
              </button>
            )}
          </Card>
        ))}
      </div>
    </Container>
  );
};

export default MyOrders;
