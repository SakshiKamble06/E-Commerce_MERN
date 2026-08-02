import React, { useEffect, useState } from "react";
import { Modal, Form, Button, Row, Col } from "react-bootstrap";
import { toast } from "react-toastify";
import api from "../../api/axios.js";
import { useApp } from "../../context/AppContext.jsx";

const emptyForm = {
  name: "",
  description: "",
  category_id: "",
  brand_id: "",
  price: "",
  discount: "0",
  quantity: "",
};

// Realistic, affordable price points (in ₹) for a natural skincare product —
// shown as quick-select buttons so admins don't accidentally enter USD-scale numbers.
const AFFORDABLE_PRICE_PRESETS = [199, 299, 499, 699, 999, 1499, 1999];

const ProductFormModal = ({ show, onClose, onSaved, editingProduct }) => {
  const { categories, brands } = useApp();
  const [form, setForm] = useState(emptyForm);
  const [mainImage, setMainImage] = useState(null);
  const [productImages, setProductImages] = useState([]);
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    if (editingProduct) {
      setForm({
        name: editingProduct.name || "",
        description: editingProduct.description || "",
        category_id: editingProduct.category_id?._id || editingProduct.category_id || "",
        brand_id: editingProduct.brand_id?._id || editingProduct.brand_id || "",
        price: editingProduct.price ?? "",
        discount: editingProduct.discount ?? "0",
        quantity: editingProduct.quantity ?? "",
      });
    } else {
      setForm(emptyForm);
    }
    setMainImage(null);
    setProductImages([]);
  }, [editingProduct, show]);

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!editingProduct && !mainImage) {
      toast.error("Please choose a main image");
      return;
    }

    setSaving(true);
    try {
      const fd = new FormData();
      Object.entries(form).forEach(([k, v]) => fd.append(k, v));
      if (mainImage) fd.append("mainImage", mainImage);
      productImages.forEach((f) => fd.append("productImages", f));

      if (editingProduct) {
        await api.put(`/api/products/updateProduct/${editingProduct._id}`, fd, {
          headers: { "Content-Type": "multipart/form-data" },
        });
        toast.success("Product updated");
      } else {
        await api.post("/api/products/createProduct", fd, {
          headers: { "Content-Type": "multipart/form-data" },
        });
        toast.success("Product created");
      }

      onSaved();
      onClose();
    } catch (error) {
      toast.error(error?.response?.data?.message || "Could not save product");
    } finally {
      setSaving(false);
    }
  };

  return (
    <Modal show={show} onHide={onClose} size="lg" centered>
      <Form onSubmit={handleSubmit}>
        <Modal.Header closeButton>
          <Modal.Title className="fs-5">{editingProduct ? "Edit Product" : "Add Product"}</Modal.Title>
        </Modal.Header>
        <Modal.Body>
          <Row className="g-3">
            <Col sm={12}>
              <Form.Label className="small fw-medium">Product Name</Form.Label>
              <Form.Control
                required
                value={form.name}
                onChange={(e) => setForm((f) => ({ ...f, name: e.target.value }))}
              />
            </Col>
            <Col sm={12}>
              <Form.Label className="small fw-medium">Description</Form.Label>
              <Form.Control
                as="textarea"
                rows={3}
                required
                value={form.description}
                onChange={(e) => setForm((f) => ({ ...f, description: e.target.value }))}
              />
            </Col>
            <Col sm={6}>
              <Form.Label className="small fw-medium">Category</Form.Label>
              <Form.Select
                required
                value={form.category_id}
                onChange={(e) => setForm((f) => ({ ...f, category_id: e.target.value }))}
              >
                <option value="">Select category</option>
                {categories.map((c) => (
                  <option key={c._id} value={c._id}>{c.categoryName}</option>
                ))}
              </Form.Select>
            </Col>
            <Col sm={6}>
              <Form.Label className="small fw-medium">Brand</Form.Label>
              <Form.Select
                required
                value={form.brand_id}
                onChange={(e) => setForm((f) => ({ ...f, brand_id: e.target.value }))}
              >
                <option value="">Select brand</option>
                {brands.map((b) => (
                  <option key={b._id} value={b._id}>{b.brandName}</option>
                ))}
              </Form.Select>
            </Col>
            <Col sm={4}>
              <Form.Label className="small fw-medium">Price (₹) — Indian Rupees</Form.Label>
              <Form.Control
                type="number"
                min="0"
                required
                value={form.price}
                onChange={(e) => setForm((f) => ({ ...f, price: e.target.value }))}
              />
              <div className="d-flex flex-wrap gap-1 mt-2">
                {AFFORDABLE_PRICE_PRESETS.map((preset) => (
                  <button
                    type="button"
                    key={preset}
                    className="btn btn-outline-secondary btn-sm py-0 px-2"
                    style={{ fontSize: "11px" }}
                    onClick={() => setForm((f) => ({ ...f, price: String(preset) }))}
                  >
                    ₹{preset}
                  </button>
                ))}
              </div>
              <div className="text-muted mt-1" style={{ fontSize: "11px" }}>
                Enter the price in ₹ (Indian Rupees) at a realistic, affordable level — not USD.
              </div>
            </Col>
            <Col sm={4}>
              <Form.Label className="small fw-medium">Discount (%)</Form.Label>
              <Form.Control
                type="number"
                min="0"
                max="90"
                value={form.discount}
                onChange={(e) => setForm((f) => ({ ...f, discount: e.target.value }))}
              />
            </Col>
            <Col sm={4}>
              <Form.Label className="small fw-medium">Stock Quantity</Form.Label>
              <Form.Control
                type="number"
                min="0"
                required
                value={form.quantity}
                onChange={(e) => setForm((f) => ({ ...f, quantity: e.target.value }))}
              />
            </Col>
            <Col sm={6}>
              <Form.Label className="small fw-medium">
                Main Image {editingProduct && "(leave blank to keep current)"}
              </Form.Label>
              <Form.Control
                type="file"
                accept="image/*"
                onChange={(e) => setMainImage(e.target.files[0])}
              />
            </Col>
            <Col sm={6}>
              <Form.Label className="small fw-medium">Additional Images (optional)</Form.Label>
              <Form.Control
                type="file"
                accept="image/*"
                multiple
                onChange={(e) => setProductImages([...e.target.files])}
              />
            </Col>
          </Row>
        </Modal.Body>
        <Modal.Footer>
          <Button variant="outline-secondary" onClick={onClose} type="button">
            Cancel
          </Button>
          <Button type="submit" disabled={saving} className="bg-navy border-0">
            {saving ? "Saving..." : "Save Product"}
          </Button>
        </Modal.Footer>
      </Form>
    </Modal>
  );
};

export default ProductFormModal;
