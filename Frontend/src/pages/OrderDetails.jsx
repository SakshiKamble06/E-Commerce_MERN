import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";

import { getOrderById } from "../api/orderApi";
import Loader from "../components/Loader";

const OrderDetails = () => {
  const { id } = useParams();

  const [order, setOrder] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchOrder();
  }, [id]);

  const fetchOrder = async () => {
    try {
      const res = await getOrderById(id);

      setOrder(res.data.order);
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
    <div className="container mt-5">
      <h2 className="fw-bold mb-4">Order Details</h2>

      <div className="card shadow p-4">
        <div className="d-flex justify-content-between">
          <div>
            <h6>Order ID</h6>

            <p>{order._id}</p>
          </div>

          <div>
            <span
              className={`badge ${
                order.orderStatus === "delivered"
                  ? "bg-success"
                  : order.orderStatus === "cancelled"
                    ? "bg-danger"
                    : "bg-warning"
              }`}
            >
              {order.orderStatus}
            </span>
          </div>
        </div>

        <hr />

        <h4 className="mb-3">Products</h4>

        {order.products.map((item) => (
          <div key={item.product_id} className="card mb-3">
            <div className="card-body d-flex align-items-center">
              <img
                src={`http://localhost:5000${item.productImage}`}
                width="80"
                height="80"
                className="rounded"
                alt={item.productName}
              />

              <div className="ms-3">
                <h6>{item.productName}</h6>

                <p className="mb-1">Quantity: {item.quantity}</p>

                <p className="mb-0">Price: ₹{item.finalPrice}</p>
              </div>
            </div>
          </div>
        ))}

        <hr />

        <h4>Shipping Address</h4>

        <p>
          {order.shippingAddress.address}
          <br />
          {order.shippingAddress.city},{order.shippingAddress.state}
          <br />
          Pincode: {order.shippingAddress.pincode}
          <br />
          Contact: {order.shippingAddress.contactNumber}
        </p>

        <hr />

        <h4>Payment Information</h4>

        <p>
          Payment Method: <strong>{order.paymentMethod}</strong>
        </p>

        <p>Subtotal: ₹{order.subtotal}</p>

        <p>Discount: ₹{order.discountAmount}</p>

        <h4>
          Total Amount:
          <span className="float-end">₹{order.totalAmount}</span>
        </h4>

        <hr />

        <h4>Order Status</h4>

        <div className="progress mt-3">
          <div
            className="progress-bar"
            style={{
              width:
                order.orderStatus === "pending"
                  ? "25%"
                  : order.orderStatus === "processing"
                    ? "50%"
                    : order.orderStatus === "shipped"
                      ? "75%"
                      : "100%",
            }}
          >
            {order.orderStatus}
          </div>
        </div>
      </div>
    </div>
  );
};

export default OrderDetails;
