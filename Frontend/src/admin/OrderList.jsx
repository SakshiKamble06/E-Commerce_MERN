import { useEffect, useState } from "react";

import { getAllOrders, updateOrderStatus } from "../api/orderApi";

import Loader from "../components/Loader";

const OrderList = () => {
  const [orders, setOrders] = useState([]);

  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchOrders();
  }, []);

  const fetchOrders = async () => {
    try {
      const res = await getAllOrders();

      setOrders(res.data.orders);
    } catch (error) {
      console.log(error);
    } finally {
      setLoading(false);
    }
  };

  const handleStatus = async (id, status) => {
    try {
      await updateOrderStatus(id, {
        orderStatus: status,
      });

      fetchOrders();
    } catch (error) {
      console.log(error);
    }
  };

  if (loading) {
    return <Loader />;
  }

  return (
    <div className="container-fluid">
      <h2 className="fw-bold mb-4">Order Management</h2>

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
                    {order.products?.map((item) => (
                      <div key={item.product_id}>
                        {item.productName}x {item.quantity}
                      </div>
                    ))}
                  </td>

                  <td>₹{order.totalAmount}</td>

                  <td>{order.paymentMethod}</td>

                  <td>
                    <select
                      className="form-select"
                      value={order.orderStatus}
                      onChange={(e) =>
                        handleStatus(
                          order._id,

                          e.target.value,
                        )
                      }
                    >
                      <option value="pending">Pending</option>

                      <option value="processing">Processing</option>

                      <option value="shipped">Shipped</option>

                      <option value="delivered">Delivered</option>

                      <option value="cancelled">Cancelled</option>
                    </select>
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

export default OrderList;
