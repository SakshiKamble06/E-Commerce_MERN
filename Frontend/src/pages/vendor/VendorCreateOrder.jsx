import React, { useEffect, useState } from "react";
import { toast } from "react-toastify";
import { Card, Table, Form, Button, Row, Col } from "react-bootstrap";
import { FiPlus, FiTrash2 } from "react-icons/fi";
import api from "../../api/axios.js";
import Loader from "../../components/Loader.jsx";
import { formatINR, resolveImage, finalPrice } from "../../utils/format.js";

const emptyItem = { productId: "", quantity: 1 };

const VendorCreateOrder = ({ onCreated }) => {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);

  const [items, setItems] = useState([{ ...emptyItem }]);
  const [customerName, setCustomerName] = useState("");
  const [customerContact, setCustomerContact] = useState("");
  const [address, setAddress] = useState({
    houseNumber: "",
    area: "",
    city: "",
    state: "",
    country: "India",
    pincode: "",
  });
  const [paymentMethod, setPaymentMethod] = useState("cash_on_delivery");

  useEffect(() => {
    api
      .get("/api/products/getMyProducts")
      .then(({ data }) => setProducts(data.products || []))
      .catch(() => setProducts([]))
      .finally(() => setLoading(false));
  }, []);

  const productById = (id) => products.find((p) => p._id === id);

  const updateItem = (index, field, value) => {
    setItems((prev) => prev.map((it, i) => (i === index ? { ...it, [field]: value } : it)));
  };

  const addItemRow = () => setItems((prev) => [...prev, { ...emptyItem }]);

  const removeItemRow = (index) => setItems((prev) => prev.filter((_, i) => i !== index));

  const total = items.reduce((sum, it) => {
    const p = productById(it.productId);
    if (!p) return sum;
    return sum + finalPrice(p) * (Number(it.quantity) || 0);
  }, 0);

  const resetForm = () => {
    setItems([{ ...emptyItem }]);
    setCustomerName("");
    setCustomerContact("");
    setAddress({ houseNumber: "", area: "", city: "", state: "", country: "India", pincode: "" });
    setPaymentMethod("cash_on_delivery");
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    const validItems = items.filter((it) => it.productId && Number(it.quantity) > 0);
    if (validItems.length === 0) {
      toast.error("Add at least one product with a quantity");
      return;
    }
    if (!customerName.trim() || !customerContact.trim()) {
      toast.error("Customer name and contact number are required");
      return;
    }

    setSubmitting(true);
    try {
      const { data } = await api.post("/api/orders/createVendorOrder", {
        items: validItems.map((it) => ({ productId: it.productId, quantity: Number(it.quantity) })),
        customerName,
        customerContact,
        shippingAddress: address,
        paymentMethod,
      });
      toast.success(`Order created — ${formatINR(data.order.totalAmount)}`);
      resetForm();
      onCreated && onCreated();
    } catch (error) {
      toast.error(error?.response?.data?.message || "Could not create order");
    } finally {
      setSubmitting(false);
    }
  };

  if (loading) return <Loader />;

  return (
    <Card className="card-shadow border-0 p-4">
      <h5 className="fw-semibold text-navy mb-1">Create an Order</h5>
      <p className="text-muted small mb-4">
        Place a manual order (phone / walk-in customer) using your own products.
      </p>

      {products.length === 0 ? (
        <p className="text-muted small mb-0">Add a product first before creating an order.</p>
      ) : (
        <Form onSubmit={handleSubmit}>
          <h6 className="text-gold fw-semibold small text-uppercase mb-2">Products</h6>
          <div className="table-responsive mb-2">
            <Table size="sm" className="align-middle">
              <thead>
                <tr className="text-muted small">
                  <th style={{ minWidth: "240px" }}>Product</th>
                  <th style={{ width: "110px" }}>Qty</th>
                  <th style={{ width: "120px" }}>Price</th>
                  <th></th>
                </tr>
              </thead>
              <tbody>
                {items.map((item, index) => {
                  const p = productById(item.productId);
                  return (
                    <tr key={index}>
                      <td>
                        <Form.Select
                          size="sm"
                          value={item.productId}
                          onChange={(e) => updateItem(index, "productId", e.target.value)}
                        >
                          <option value="">Select product…</option>
                          {products.map((prod) => (
                            <option key={prod._id} value={prod._id} disabled={prod.quantity <= 0}>
                              {prod.name} {prod.quantity <= 0 ? "(out of stock)" : `(${prod.quantity} in stock)`}
                            </option>
                          ))}
                        </Form.Select>
                      </td>
                      <td>
                        <Form.Control
                          size="sm"
                          type="number"
                          min={1}
                          max={p?.quantity || 99}
                          value={item.quantity}
                          onChange={(e) => updateItem(index, "quantity", e.target.value)}
                        />
                      </td>
                      <td className="small">
                        {p ? formatINR(finalPrice(p) * (Number(item.quantity) || 0)) : "—"}
                      </td>
                      <td>
                        {items.length > 1 && (
                          <Button variant="outline-danger" size="sm" onClick={() => removeItemRow(index)}>
                            <FiTrash2 size={14} />
                          </Button>
                        )}
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </Table>
          </div>
          <Button variant="outline-secondary" size="sm" className="mb-4" onClick={addItemRow}>
            <FiPlus size={14} className="me-1" /> Add another product
          </Button>

          <h6 className="text-gold fw-semibold small text-uppercase mb-2">Customer Details</h6>
          <Row className="g-3 mb-3">
            <Col md={6}>
              <Form.Label className="small">Customer Name</Form.Label>
              <Form.Control value={customerName} onChange={(e) => setCustomerName(e.target.value)} placeholder="Full name" required />
            </Col>
            <Col md={6}>
              <Form.Label className="small">Contact Number</Form.Label>
              <Form.Control value={customerContact} onChange={(e) => setCustomerContact(e.target.value)} placeholder="10-digit mobile number" required />
            </Col>
          </Row>

          <Row className="g-3 mb-3">
            <Col md={6}>
              <Form.Label className="small">House / Flat No.</Form.Label>
              <Form.Control value={address.houseNumber} onChange={(e) => setAddress({ ...address, houseNumber: e.target.value })} />
            </Col>
            <Col md={6}>
              <Form.Label className="small">Area / Street</Form.Label>
              <Form.Control value={address.area} onChange={(e) => setAddress({ ...address, area: e.target.value })} />
            </Col>
            <Col md={4}>
              <Form.Label className="small">City</Form.Label>
              <Form.Control value={address.city} onChange={(e) => setAddress({ ...address, city: e.target.value })} />
            </Col>
            <Col md={4}>
              <Form.Label className="small">State</Form.Label>
              <Form.Control value={address.state} onChange={(e) => setAddress({ ...address, state: e.target.value })} />
            </Col>
            <Col md={4}>
              <Form.Label className="small">Pincode</Form.Label>
              <Form.Control value={address.pincode} onChange={(e) => setAddress({ ...address, pincode: e.target.value })} />
            </Col>
          </Row>

          <Row className="g-3 align-items-end mb-4">
            <Col md={4}>
              <Form.Label className="small">Payment Method</Form.Label>
              <Form.Select value={paymentMethod} onChange={(e) => setPaymentMethod(e.target.value)}>
                <option value="cash_on_delivery">Cash on Delivery</option>
                <option value="online">Online (already paid)</option>
              </Form.Select>
            </Col>
            <Col md={8} className="text-md-end">
              <div className="small text-muted">Order Total</div>
              <div className="fs-4 fw-semibold text-price">{formatINR(total)}</div>
            </Col>
          </Row>

          <Button type="submit" className="btn-cta rounded-pill border px-4" disabled={submitting}>
            {submitting ? "Placing order…" : "Create Order"}
          </Button>
        </Form>
      )}
    </Card>
  );
};

export default VendorCreateOrder;
