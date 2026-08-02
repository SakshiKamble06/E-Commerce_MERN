import React, { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import { useSelector, useDispatch } from "react-redux";
import { toast } from "react-toastify";
import { Container, Row, Col, Card, Form, Button } from "react-bootstrap";
import api from "../api/axios.js";
import { useApp } from "../context/AppContext.jsx";
import { formatINR, finalPrice } from "../utils/format.js";
import { selectCartItems, fetchCart } from "../redux/cartSlice.js";

const emptyAddress = {
  name: "",
  contactNumber: "",
  houseNumber: "",
  area: "",
  city: "",
  state: "",
  country: "India",
  pincode: "",
};

const Checkout = () => {
  const { user } = useApp();
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const items = useSelector(selectCartItems);

  const [address, setAddress] = useState({
    ...emptyAddress,
    name: user?.name || "",
    contactNumber: user?.contactNumber || "",
    houseNumber: user?.address?.houseNumber || "",
    area: user?.address?.area || "",
    city: user?.address?.city || "",
    state: user?.address?.state || "",
    country: user?.address?.country || "India",
    pincode: user?.address?.pincode || "",
  });
  const [paymentMethod, setPaymentMethod] = useState("cash_on_delivery");
  const [placing, setPlacing] = useState(false);

  const subtotal = items.reduce((sum, item) => {
    const product = item.product_id;
    if (!product) return sum;
    return sum + finalPrice(product) * item.quantity;
  }, 0);

  if (!user) {
    return (
      <Container style={{ maxWidth: "900px" }} className="px-4 py-5 text-center">
        <h4 className="fw-semibold text-navy mb-3">Sign in to checkout</h4>
        <Link to="/login" className="btn btn-cta rounded-pill px-4 py-2">Sign In</Link>
      </Container>
    );
  }

  if (items.length === 0) {
    return (
      <Container style={{ maxWidth: "900px" }} className="px-4 py-5 text-center">
        <h4 className="fw-semibold text-navy mb-2">Your cart is empty</h4>
        <Link to="/products" className="text-link hover-underline">Continue shopping</Link>
      </Container>
    );
  }

  const handleChange = (e) => {
    setAddress((a) => ({ ...a, [e.target.name]: e.target.value }));
  };

  const handlePlaceOrder = async (e) => {
    e.preventDefault();

    for (const key of Object.keys(emptyAddress)) {
      if (!address[key]?.trim()) {
        toast.error("Please fill in all shipping address fields");
        return;
      }
    }

    setPlacing(true);
    try {
      const { data } = await api.post("/api/orders/createOrder", {
        shippingAddress: address,
        paymentMethod,
      });

      const order = data.order;

      if (paymentMethod === "online") {
        const { data: session } = await api.post("/api/payments/createCheckoutSession", {
          orderId: order._id,
        });
        window.location.href = session.url;
        return;
      }

      await dispatch(fetchCart());
      toast.success("Order placed successfully");
      navigate(`/order-success?orderId=${order._id}`);
    } catch (error) {
      toast.error(error?.response?.data?.message || "Could not place order");
    } finally {
      setPlacing(false);
    }
  };

  const fields = [
    ["name", "Full Name", 6],
    ["contactNumber", "Contact Number", 6],
    ["houseNumber", "House / Flat No.", 6],
    ["area", "Area / Street", 12],
    ["city", "City", 6],
    ["state", "State", 6],
    ["country", "Country", 6],
    ["pincode", "Pincode", 6],
  ];

  return (
    <Container fluid="xl" className="px-3 py-4">
      <Row className="g-4">
        <Col lg={8}>
          <Form onSubmit={handlePlaceOrder}>
            <Card className="card-shadow border-0 p-4 mb-4">
              <h4 className="fw-semibold text-navy border-bottom pb-3 mb-3">Shipping Address</h4>
              <Row className="g-3">
                {fields.map(([key, label, col]) => (
                  <Col key={key} sm={col}>
                    <Form.Label className="small fw-medium text-navy">{label}</Form.Label>
                    <Form.Control
                      name={key}
                      value={address[key]}
                      onChange={handleChange}
                      required
                      size="sm"
                    />
                  </Col>
                ))}
              </Row>
            </Card>

            <Card className="card-shadow border-0 p-4">
              <h5 className="fw-semibold text-navy border-bottom pb-3 mb-3">Payment Method</h5>
              <div className="d-flex flex-column gap-3">
                <label
                  className="d-flex align-items-center gap-3 border rounded p-3"
                  style={{
                    cursor: "pointer",
                    borderColor: paymentMethod === "cash_on_delivery" ? "var(--accent)" : "#dee2e6",
                    backgroundColor: paymentMethod === "cash_on_delivery" ? "#fff8f0" : "transparent",
                  }}
                >
                  <Form.Check
                    type="radio"
                    name="paymentMethod"
                    checked={paymentMethod === "cash_on_delivery"}
                    onChange={() => setPaymentMethod("cash_on_delivery")}
                  />
                  <div>
                    <p className="fw-medium small mb-0">Cash on Delivery</p>
                    <p className="text-muted small mb-0">Pay with cash when your order arrives</p>
                  </div>
                </label>
                <label
                  className="d-flex align-items-center gap-3 border rounded p-3"
                  style={{
                    cursor: "pointer",
                    borderColor: paymentMethod === "online" ? "var(--accent)" : "#dee2e6",
                    backgroundColor: paymentMethod === "online" ? "#fff8f0" : "transparent",
                  }}
                >
                  <Form.Check
                    type="radio"
                    name="paymentMethod"
                    checked={paymentMethod === "online"}
                    onChange={() => setPaymentMethod("online")}
                  />
                  <div>
                    <p className="fw-medium small mb-0">Pay Online (Card)</p>
                    <p className="text-muted small mb-0">Secure checkout powered by Stripe</p>
                  </div>
                </label>
              </div>

              <Button type="submit" disabled={placing} className="btn-cta rounded-pill w-100 mt-4 border">
                {placing ? "Placing Order..." : paymentMethod === "online" ? "Continue to Payment" : "Place Order"}
              </Button>
            </Card>
          </Form>
        </Col>

        <Col lg={4}>
          <Card className="card-shadow border-0 p-4">
            <h5 className="fw-semibold text-navy border-bottom pb-3 mb-3">Order Summary</h5>
            <div className="d-flex flex-column gap-2 small mb-3" style={{ maxHeight: "260px", overflowY: "auto" }}>
              {items.map((item) => {
                const product = item.product_id;
                if (!product) return null;
                return (
                  <div key={product._id} className="d-flex justify-content-between gap-2">
                    <span className="line-clamp-1">{product.name} × {item.quantity}</span>
                    <span className="flex-shrink-0">{formatINR(finalPrice(product) * item.quantity)}</span>
                  </div>
                );
              })}
            </div>
            <div className="border-top pt-3 d-flex justify-content-between fw-semibold text-navy">
              <span>Total</span>
              <span className="text-price">{formatINR(subtotal)}</span>
            </div>
          </Card>
        </Col>
      </Row>
    </Container>
  );
};

export default Checkout;
