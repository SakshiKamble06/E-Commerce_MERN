import React, { useEffect, useState } from "react";
import { Card, Table, Badge } from "react-bootstrap";
import api from "../../api/axios.js";
import Loader from "../../components/Loader.jsx";
import { formatINR } from "../../utils/format.js";
import { useApp } from "../../context/AppContext.jsx";

const STATUS_VARIANT = {
  placed: "primary",
  confirmed: "primary",
  processing: "warning",
  shipped: "info",
  out_for_delivery: "info",
  delivered: "success",
  cancelled: "danger",
};

const VendorOrders = () => {
  const { user } = useApp();
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    api
      .get("/api/orders/getVendorOrders")
      .then(({ data }) => setOrders(data.orders || []))
      .catch(() => setOrders([]))
      .finally(() => setLoading(false));
  }, []);

  if (loading) return <Loader />;

  return (
    <Card className="card-shadow border-0 p-4">
      <h5 className="fw-semibold text-navy mb-3">Orders containing my products ({orders.length})</h5>

      <div className="table-responsive">
        <Table hover className="align-middle small">
          <thead>
            <tr className="text-muted">
              <th>Order ID</th>
              <th>Date</th>
              <th>My Items</th>
              <th>Status</th>
              <th>Payment</th>
            </tr>
          </thead>
          <tbody>
            {orders.map((o) => {
              const myItems = o.products.filter((item) => item.vendor_id === user?._id || item.vendor_id?._id === user?._id);
              return (
                <tr key={o._id}>
                  <td className="font-monospace" style={{ fontSize: "11px" }}>{o._id.slice(-8)}</td>
                  <td>{new Date(o.orderDate).toLocaleDateString()}</td>
                  <td>
                    {(myItems.length ? myItems : o.products).map((item) => (
                      <div key={item.product_id} className="line-clamp-1">
                        {item.productName} × {item.quantity} — {formatINR(item.finalPrice * item.quantity)}
                      </div>
                    ))}
                  </td>
                  <td>
                    <Badge bg={STATUS_VARIANT[o.orderStatus] || "secondary"} className="text-capitalize">
                      {o.orderStatus.replace(/_/g, " ")}
                    </Badge>
                  </td>
                  <td className="text-capitalize">{o.paymentMethod.replace(/_/g, " ")} · {o.paymentStatus}</td>
                </tr>
              );
            })}
            {orders.length === 0 && (
              <tr><td colSpan={5} className="text-center text-muted py-4">No orders yet for your products.</td></tr>
            )}
          </tbody>
        </Table>
      </div>
    </Card>
  );
};

export default VendorOrders;
