import React, { useEffect, useState } from "react";
import { toast } from "react-toastify";
import { Card, Table, Button, Modal, Form } from "react-bootstrap";
import api from "../../api/axios.js";
import Loader from "../../components/Loader.jsx";
import { resolveImage } from "../../utils/format.js";

const AdminCategories = () => {
  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showModal, setShowModal] = useState(false);
  const [editing, setEditing] = useState(null);
  const [name, setName] = useState("");
  const [image, setImage] = useState(null);
  const [galleryImages, setGalleryImages] = useState([]);
  const [saving, setSaving] = useState(false);

  const load = () => {
    setLoading(true);
    api
      .get("/api/categories/getAllCategories")
      .then(({ data }) => setCategories(data.categories || []))
      .catch(() => setCategories([]))
      .finally(() => setLoading(false));
  };

  useEffect(() => {
    load();
  }, []);

  const openAdd = () => {
    setEditing(null);
    setName("");
    setImage(null);
    setGalleryImages([]);
    setShowModal(true);
  };

  const openEdit = (cat) => {
    setEditing(cat);
    setName(cat.categoryName);
    setImage(null);
    setGalleryImages([]);
    setShowModal(true);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSaving(true);
    try {
      const fd = new FormData();
      fd.append("categoryName", name);
      galleryImages.forEach((f) => fd.append("images", f));

      if (editing) {
        // update route's multer field is "categoryImage"
        if (image) fd.append("categoryImage", image);
        await api.put(`/api/categories/updateCategory/${editing._id}`, fd, {
          headers: { "Content-Type": "multipart/form-data" },
        });
        toast.success("Category updated");
      } else {
        // create route's multer field is "image"
        if (!image) {
          toast.error("Please choose a cover image");
          setSaving(false);
          return;
        }
        fd.append("image", image);
        await api.post("/api/categories/createCategory", fd, {
          headers: { "Content-Type": "multipart/form-data" },
        });
        toast.success("Category created");
      }
      setShowModal(false);
      load();
    } catch (error) {
      toast.error(error?.response?.data?.message || "Could not save category");
    } finally {
      setSaving(false);
    }
  };

  const toggleStatus = async (cat) => {
    try {
      await api.put(`/api/categories/updateCategoryStatus/${cat._id}`, { isActive: !cat.isActive });
      load();
    } catch (error) {
      toast.error(error?.response?.data?.message || "Could not update status");
    }
  };

  const handleDelete = async (id) => {
    if (!window.confirm("Delete this category?")) return;
    try {
      await api.delete(`/api/categories/deleteCategory/${id}`);
      toast.success("Category deleted");
      load();
    } catch (error) {
      toast.error(error?.response?.data?.message || "Could not delete category");
    }
  };

  return (
    <Card className="card-shadow border-0 p-4">
      <div className="d-flex align-items-center justify-content-between mb-3">
        <h5 className="fw-semibold text-navy mb-0">Categories ({categories.length})</h5>
        <Button onClick={openAdd} className="btn-cta rounded-pill border small px-3">
          + Add Category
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
                <th>Gallery</th>
                <th>Name</th>
                <th>Status</th>
                <th></th>
              </tr>
            </thead>
            <tbody>
              {categories.map((c) => (
                <tr key={c._id}>
                  <td>
                    <img src={resolveImage(c.categoryImage)} alt={c.categoryName} style={{ width: 42, height: 42, objectFit: "cover" }} className="rounded" />
                  </td>
                  <td>
                    {c.categoryImages && c.categoryImages.length > 0 ? (
                      <div className="d-flex gap-1">
                        {c.categoryImages.slice(0, 3).map((img, i) => (
                          <img
                            key={i}
                            src={resolveImage(img)}
                            alt=""
                            style={{ width: 28, height: 28, objectFit: "cover" }}
                            className="rounded border"
                          />
                        ))}
                        {c.categoryImages.length > 3 && (
                          <span className="text-muted align-self-center">+{c.categoryImages.length - 3}</span>
                        )}
                      </div>
                    ) : (
                      <span className="text-muted">—</span>
                    )}
                  </td>
                  <td>{c.categoryName}</td>
                  <td>
                    <span className={c.isActive ? "text-success" : "text-price"}>
                      {c.isActive ? "Active" : "Inactive"}
                    </span>
                  </td>
                  <td className="text-end">
                    <Button size="sm" variant="outline-secondary" className="me-2" onClick={() => openEdit(c)}>
                      Edit
                    </Button>
                    <Button size="sm" variant="outline-secondary" className="me-2" onClick={() => toggleStatus(c)}>
                      {c.isActive ? "Deactivate" : "Activate"}
                    </Button>
                    <Button size="sm" variant="outline-danger" onClick={() => handleDelete(c._id)}>
                      Delete
                    </Button>
                  </td>
                </tr>
              ))}
              {categories.length === 0 && (
                <tr><td colSpan={5} className="text-center text-muted py-4">No categories yet.</td></tr>
              )}
            </tbody>
          </Table>
        </div>
      )}

      <Modal show={showModal} onHide={() => setShowModal(false)} centered>
        <Form onSubmit={handleSubmit}>
          <Modal.Header closeButton>
            <Modal.Title className="fs-5">{editing ? "Edit Category" : "Add Category"}</Modal.Title>
          </Modal.Header>
          <Modal.Body>
            <Form.Label className="small fw-medium">Category Name</Form.Label>
            <Form.Control required value={name} onChange={(e) => setName(e.target.value)} className="mb-3" />

            <Form.Label className="small fw-medium">
              Cover Image {editing && "(leave blank to keep current)"}
            </Form.Label>
            <Form.Control type="file" accept="image/*" onChange={(e) => setImage(e.target.files[0])} className="mb-3" />

            <Form.Label className="small fw-medium">
              Gallery Images (optional — show multiple images for this category)
            </Form.Label>
            <Form.Control
              type="file"
              accept="image/*"
              multiple
              onChange={(e) => setGalleryImages([...e.target.files])}
            />
            {galleryImages.length > 0 && (
              <div className="d-flex flex-wrap gap-2 mt-2">
                {galleryImages.map((f, i) => (
                  <img
                    key={i}
                    src={URL.createObjectURL(f)}
                    alt=""
                    style={{ width: 48, height: 48, objectFit: "cover" }}
                    className="rounded border"
                  />
                ))}
              </div>
            )}
            {editing && editing.categoryImages && editing.categoryImages.length > 0 && galleryImages.length === 0 && (
              <div className="mt-2">
                <div className="text-muted small mb-1">Current gallery (upload new files above to replace):</div>
                <div className="d-flex flex-wrap gap-2">
                  {editing.categoryImages.map((img, i) => (
                    <img
                      key={i}
                      src={resolveImage(img)}
                      alt=""
                      style={{ width: 48, height: 48, objectFit: "cover" }}
                      className="rounded border"
                    />
                  ))}
                </div>
              </div>
            )}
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

export default AdminCategories;
