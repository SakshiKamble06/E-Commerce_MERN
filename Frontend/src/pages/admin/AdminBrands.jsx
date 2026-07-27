import React, { useEffect, useState } from "react";
import { toast } from "react-toastify";
import { Card, Table, Button, Modal, Form } from "react-bootstrap";
import api from "../../api/axios.js";
import Loader from "../../components/Loader.jsx";
import { resolveImage } from "../../utils/format.js";

const AdminBrands = () => {
  const [brands, setBrands] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showModal, setShowModal] = useState(false);
  const [editing, setEditing] = useState(null);
  const [name, setName] = useState("");
  const [image, setImage] = useState(null);
  const [saving, setSaving] = useState(false);

  const load = () => {
    setLoading(true);
    api
      .get("/api/brands/getAllBrands")
      .then(({ data }) => setBrands(data.brands || []))
      .catch(() => setBrands([]))
      .finally(() => setLoading(false));
  };

  useEffect(() => {
    load();
  }, []);

  const openAdd = () => {
    setEditing(null);
    setName("");
    setImage(null);
    setShowModal(true);
  };

  const openEdit = (brand) => {
    setEditing(brand);
    setName(brand.brandName);
    setImage(null);
    setShowModal(true);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSaving(true);
    try {
      const fd = new FormData();
      fd.append("brandName", name);
      if (image) fd.append("image", image);

      if (editing) {
        await api.put(`/api/brands/updateBrand/${editing._id}`, fd, {
          headers: { "Content-Type": "multipart/form-data" },
        });
        toast.success("Brand updated");
      } else {
        if (!image) {
          toast.error("Please choose an image");
          setSaving(false);
          return;
        }
        await api.post("/api/brands/createBrand", fd, {
          headers: { "Content-Type": "multipart/form-data" },
        });
        toast.success("Brand created");
      }
      setShowModal(false);
      load();
    } catch (error) {
      toast.error(error?.response?.data?.message || "Could not save brand");
    } finally {
      setSaving(false);
    }
  };

  const handleDelete = async (id) => {
    if (!window.confirm("Delete this brand?")) return;
    try {
      await api.delete(`/api/brands/deleteBrand/${id}`);
      toast.success("Brand deleted");
      load();
    } catch (error) {
      toast.error(error?.response?.data?.message || "Could not delete brand");
    }
  };

  return (
    <Card className="card-shadow border-0 p-4">
      <div className="d-flex align-items-center justify-content-between mb-3">
        <h5 className="fw-semibold text-navy mb-0">Brands ({brands.length})</h5>
        <Button onClick={openAdd} className="btn-cta rounded-pill border small px-3">
          + Add Brand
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
                <th></th>
              </tr>
            </thead>
            <tbody>
              {brands.map((b) => (
                <tr key={b._id}>
                  <td>
                    <img src={resolveImage(b.brandImage)} alt={b.brandName} style={{ width: 42, height: 42, objectFit: "cover" }} className="rounded" />
                  </td>
                  <td>{b.brandName}</td>
                  <td className="text-end">
                    <Button size="sm" variant="outline-secondary" className="me-2" onClick={() => openEdit(b)}>
                      Edit
                    </Button>
                    <Button size="sm" variant="outline-danger" onClick={() => handleDelete(b._id)}>
                      Delete
                    </Button>
                  </td>
                </tr>
              ))}
              {brands.length === 0 && (
                <tr><td colSpan={3} className="text-center text-muted py-4">No brands yet.</td></tr>
              )}
            </tbody>
          </Table>
        </div>
      )}

      <Modal show={showModal} onHide={() => setShowModal(false)} centered>
        <Form onSubmit={handleSubmit}>
          <Modal.Header closeButton>
            <Modal.Title className="fs-5">{editing ? "Edit Brand" : "Add Brand"}</Modal.Title>
          </Modal.Header>
          <Modal.Body>
            <Form.Label className="small fw-medium">Brand Name</Form.Label>
            <Form.Control required value={name} onChange={(e) => setName(e.target.value)} className="mb-3" />
            <Form.Label className="small fw-medium">
              Image {editing && "(leave blank to keep current)"}
            </Form.Label>
            <Form.Control type="file" accept="image/*" onChange={(e) => setImage(e.target.files[0])} />
          </Modal.Body>
          <Modal.Footer>
            <Button variant="outline-secondary" type="button" onClick={() => setShowModal(false)}>Cancel</Button>
            <Button type="submit" disabled={saving} className="bg-navy border-0">{saving ? "Saving..." : "Save"}</Button>
          </Modal.Footer>
        </Form>
      </Modal>
    </Card>
  );
};

export default AdminBrands;
