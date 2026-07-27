import React, { useEffect, useState } from "react";
import { toast } from "react-toastify";
import { Card, Table, Button } from "react-bootstrap";
import api from "../../api/axios.js";
import Loader from "../../components/Loader.jsx";
import ProductFormModal from "../../components/admin/ProductFormModal.jsx";
import { formatINR, resolveImage } from "../../utils/format.js";

const VendorProducts = () => {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showModal, setShowModal] = useState(false);
  const [editingProduct, setEditingProduct] = useState(null);

  const load = () => {
    setLoading(true);
    api
      .get("/api/products/getMyProducts")
      .then(({ data }) => setProducts(data.products || []))
      .catch(() => setProducts([]))
      .finally(() => setLoading(false));
  };

  useEffect(() => {
    load();
  }, []);

  const handleDelete = async (id) => {
    if (!window.confirm("Delete this product? This cannot be undone.")) return;
    try {
      await api.delete(`/api/products/deleteProduct/${id}`);
      toast.success("Product deleted");
      load();
    } catch (error) {
      toast.error(error?.response?.data?.message || "Could not delete product");
    }
  };

  const openAdd = () => {
    setEditingProduct(null);
    setShowModal(true);
  };

  const openEdit = (product) => {
    setEditingProduct(product);
    setShowModal(true);
  };

  return (
    <Card className="card-shadow border-0 p-4">
      <div className="d-flex align-items-center justify-content-between mb-3">
        <h5 className="fw-semibold text-navy mb-0">My Products ({products.length})</h5>
        <Button onClick={openAdd} className="btn-cta rounded-pill border small px-3">
          + Add Product
        </Button>
      </div>

      {loading ? (
        <Loader />
      ) : (
        <div className="table-responsive">
          <Table hover className="align-middle small">
            <thead>
              <tr className="text-muted">
                <th>Image</th>
                <th>Name</th>
                <th>Price</th>
                <th>Stock</th>
                <th></th>
              </tr>
            </thead>
            <tbody>
              {products.map((p) => (
                <tr key={p._id}>
                  <td>
                    <img src={resolveImage(p.mainImage)} alt={p.name} style={{ width: 42, height: 42, objectFit: "contain" }} className="bg-light rounded" />
                  </td>
                  <td className="line-clamp-1" style={{ maxWidth: "260px" }}>{p.name}</td>
                  <td>{formatINR(p.price)}</td>
                  <td>
                    <span className={p.quantity > 0 ? "text-success" : "text-price"}>{p.quantity}</span>
                  </td>
                  <td className="text-end">
                    <Button size="sm" variant="outline-secondary" className="me-2" onClick={() => openEdit(p)}>
                      Edit
                    </Button>
                    <Button size="sm" variant="outline-danger" onClick={() => handleDelete(p._id)}>
                      Delete
                    </Button>
                  </td>
                </tr>
              ))}
              {products.length === 0 && (
                <tr><td colSpan={5} className="text-center text-muted py-4">You haven't added any products yet.</td></tr>
              )}
            </tbody>
          </Table>
        </div>
      )}

      <ProductFormModal
        show={showModal}
        onClose={() => setShowModal(false)}
        onSaved={load}
        editingProduct={editingProduct}
      />
    </Card>
  );
};

export default VendorProducts;
