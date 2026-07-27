import React, { useEffect, useState } from "react";
import { Link, useSearchParams } from "react-router-dom";
import { FiCheckCircle } from "react-icons/fi";
import { Container } from "react-bootstrap";
import api from "../api/axios.js";
import Loader from "../components/Loader.jsx";
import { formatINR } from "../utils/format.js";

const OrderSuccess = () => {
  const [searchParams] = useSearchParams();
  const sessionId = searchParams.get("session_id");
  const orderId = searchParams.get("orderId");

  const [order, setOrder] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const load = async () => {
      try {
        if (sessionId) {
          const { data } = await api.get(`/api/payments/verifySession/${sessionId}`);
          setOrder(data.order);
        } else if (orderId) {
          const { data } = await api.get(`/api/orders/getOrderById/${orderId}`);
          setOrder(data.order);
        }
      } catch {
        setOrder(null);
      } finally {
        setLoading(false);
      }
    };
    load();
  }, [sessionId, orderId]);

  if (loading) return <Loader label="Confirming your order..." />;

  return (
    <Container style={{ maxWidth: "700px" }} className="px-4 py-5 text-center">
      <FiCheckCircle className="text-success mb-3" size={56} />
      <h3 className="fw-semibold text-navy mb-2">
        {order ? "Order placed successfully!" : "Thanks — we're processing your order"}
      </h3>
      {order && (
        <>
          <p className="text-secondary mb-1">Order ID: <span className="font-monospace">{order._id}</span></p>
          <p className="text-secondary mb-4">
            Total: <span className="fw-semibold text-price">{formatINR(order.totalAmount)}</span> ·{" "}
            Payment: {order.paymentStatus === "paid" ? "Paid" : "Cash on Delivery"}
          </p>
        </>
      )}
      <p className="small text-muted mb-4">A confirmation email is on its way to your inbox.</p>
      <div className="d-flex gap-3 justify-content-center">
        <Link to="/orders" className="btn bg-navy text-white rounded-pill px-4 py-2 small fw-medium">
          View Your Orders
        </Link>
        <Link to="/products" className="btn btn-outline-dark rounded-pill px-4 py-2 small fw-medium">
          Continue Shopping
        </Link>
      </div>
    </Container>
  );
};

export default OrderSuccess;
