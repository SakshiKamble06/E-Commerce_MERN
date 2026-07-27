import { useState } from "react";
import { useNavigate } from "react-router-dom";

import { createCategory } from "../api/categoryApi";

const AddCategory = () => {
  const navigate = useNavigate();

  const [categoryName, setCategoryName] = useState("");

  const [image, setImage] = useState(null);

  const [preview, setPreview] = useState("");

  const [loading, setLoading] = useState(false);

  const handleImage = (e) => {
    const file = e.target.files[0];

    setImage(file);

    setPreview(URL.createObjectURL(file));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!categoryName || !image) {
      alert("All fields are required");

      return;
    }

    try {
      setLoading(true);

      const formData = new FormData();

      formData.append("categoryName", categoryName);

      formData.append("categoryImage", image);

      await createCategory(formData);

      navigate("/admin/categories");
    } catch (error) {
      console.log(error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="container mt-5">
      <div className="card shadow p-4">
        <h2 className="fw-bold mb-4">Add Category</h2>

        <form onSubmit={handleSubmit}>
          <div className="mb-3">
            <label className="form-label">Category Name</label>

            <input
              type="text"
              className="form-control"
              placeholder="Enter category name"
              value={categoryName}
              onChange={(e) => setCategoryName(e.target.value)}
            />
          </div>

          <div className="mb-3">
            <label className="form-label">Category Image</label>

            <input
              type="file"
              className="form-control"
              accept="image/*"
              onChange={handleImage}
            />
          </div>

          {preview && (
            <div className="mb-3">
              <img
                src={preview}
                width="150"
                height="150"
                className="rounded shadow"
                alt="preview"
              />
            </div>
          )}

          <button className="btn btn-dark px-4" disabled={loading}>
            {loading ? "Creating..." : "Create Category"}
          </button>

          <button
            type="button"
            className="btn btn-secondary ms-2"
            onClick={() => navigate("/admin/categories")}
          >
            Cancel
          </button>
        </form>
      </div>
    </div>
  );
};

export default AddCategory;
