import React, { useEffect, useState } from "react";
import { toast } from "react-toastify";
import { Card, Table, Form, Badge } from "react-bootstrap";
import api from "../../api/axios.js";
import Loader from "../../components/Loader.jsx";
import { formatINR } from "../../utils/format.js";

const STATUS_OPTIONS = [
  "placed",
  "confirmed",
  "processing",
  "shipped",
  "out_for_delivery",
  "delivered",
  "cancelled",
];

const STATUS_VARIANT = {
  placed: "primary",
  confirmed: "primary",
  processing: "warning",
  shipped: "info",
  out_for_delivery: "info",
  delivered: "success",
  cancelled: "danger",
};

const AdminOrders = () => {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);

  const load = () => {
    setLoading(true);
    api
      .get("/api/orders/getAllOrders")
      .then(({ data }) => setOrders(data.orders || []))
      .catch(() => setOrders([]))
      .finally(() => setLoading(false));
  };

  useEffect(() => {
    load();
  }, []);

  const updateStatus = async (orderId, orderStatus) => {
    try {
      await api.put(`/api/orders/updateOrderStatus/${orderId}`, { orderStatus });
      toast.success("Order status updated");
      load();
    } catch (error) {
      toast.error(error?.response?.data?.message || "Could not update status");
    }
  };

  return (
    <Card className="card-shadow border-0 p-4">
      <h5 className="fw-semibold text-navy mb-3">All Orders ({orders.length})</h5>

      {loading ? (
        <Loader />
      ) : (
        <div className="table-responsive">
          <Table hover className="align-middle small">
            <thead>
              <tr className="text-muted">
                <th>Order ID</th>
                <th>Customer</th>
                <th>Date</th>
                <th>Total</th>
                <th>Payment</th>
                <th>Status</th>
                <th style={{ width: "200px" }}>Update Status</th>
              </tr>
            </thead>
            <tbody>
              {orders.map((o) => (
                <tr key={o._id}>
                  <td className="font-monospace" style={{ fontSize: "11px" }}>{o._id.slice(-8)}</td>
                  <td>
                    <div>{o.user_id?.name || "—"}</div>
                    <div className="text-muted" style={{ fontSize: "11px" }}>{o.user_id?.email}</div>
                  </td>
                  <td>{new Date(o.orderDate).toLocaleDateString()}</td>
                  <td className="text-price fw-medium">{formatINR(o.totalAmount)}</td>
                  <td className="text-capitalize">{o.paymentMethod.replace(/_/g, " ")} · {o.paymentStatus}</td>
                  <td>
                    <Badge bg={STATUS_VARIANT[o.orderStatus] || "secondary"} className="text-capitalize">
                      {o.orderStatus.replace(/_/g, " ")}
                    </Badge>
                  </td>
                  <td>
                    <Form.Select
                      size="sm"
                      value={o.orderStatus}
                      onChange={(e) => updateStatus(o._id, e.target.value)}
                    >
                      {STATUS_OPTIONS.map((s) => (
                        <option key={s} value={s}>{s.replace(/_/g, " ")}</option>
                      ))}
                    </Form.Select>
                  </td>
                </tr>
              ))}
              {orders.length === 0 && (
                <tr><td colSpan={7} className="text-center text-muted py-4">No orders yet.</td></tr>
              )}
            </tbody>
          </Table>
        </div>
      )}
    </Card>
  );
};

export default AdminOrders;
