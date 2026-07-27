import { useEffect, useState } from "react";

import { getVendorOrders } from "../api/orderApi";

import Loader from "../components/Loader";

const VendorOrders = () => {
  const [orders, setOrders] = useState([]);

  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchOrders();
  }, []);

  const fetchOrders = async () => {
    try {
      const res = await getVendorOrders();

      setOrders(res.data.orders);
    } catch (error) {
      console.log(error);
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return <Loader />;
  }

  return (
    <div className="container-fluid">
      <h2 className="fw-bold mb-4">Vendor Orders</h2>

      <div className="card shadow p-3">
        <div className="table-responsive">
          <table className="table table-hover align-middle">
            <thead className="table-dark">
              <tr>
                <th>Order ID</th>

                <th>Customer</th>

                <th>Products</th>

                <th>Amount</th>

                <th>Payment</th>

                <th>Status</th>
              </tr>
            </thead>

            <tbody>
              {orders.map((order) => (
                <tr key={order._id}>
                  <td>
                    <small>{order._id}</small>
                  </td>

                  <td>
                    <h6>{order.user_id?.name}</h6>

                    <small>{order.user_id?.email}</small>
                  </td>

                  <td>
                    {order.products
                      ?.filter((item) => item.vendor_id)

                      .map((item) => (
                        <div key={item.product_id}>
                          <strong>{item.productName}</strong>
                          <br />
                          Qty:
                          {item.quantity}
                        </div>
                      ))}
                  </td>

                  <td>₹{order.totalAmount}</td>

                  <td>{order.paymentMethod}</td>

                  <td>
                    <span
                      className={`badge 

${
  order.orderStatus === "delivered"
    ? "bg-success"
    : order.orderStatus === "cancelled"
      ? "bg-danger"
      : "bg-warning"
}`}
                    >
                      {order.orderStatus}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default VendorOrders;
