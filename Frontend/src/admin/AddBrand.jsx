import { useState } from "react";
import { useNavigate } from "react-router-dom";

import { createBrand } from "../api/brandApi";

const AddBrand = () => {
  const navigate = useNavigate();

  const [brandName, setBrandName] = useState("");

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

    if (!brandName || !image) {
      alert("All fields are required");

      return;
    }

    try {
      setLoading(true);

      const formData = new FormData();

      formData.append("brandName", brandName);

      formData.append("brandImage", image);

      await createBrand(formData);

      navigate("/admin/brands");
    } catch (error) {
      console.log(error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="container mt-5">
      <div className="card shadow p-4">
        <h2 className="fw-bold mb-4">Add Brand</h2>

        <form onSubmit={handleSubmit}>
          <div className="mb-3">
            <label className="form-label">Brand Name</label>

            <input
              type="text"
              className="form-control"
              placeholder="Enter brand name"
              value={brandName}
              onChange={(e) => setBrandName(e.target.value)}
            />
          </div>

          <div className="mb-3">
            <label className="form-label">Brand Image</label>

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
            {loading ? "Creating..." : "Create Brand"}
          </button>

          <button
            type="button"
            className="btn btn-secondary ms-2"
            onClick={() => navigate("/admin/brands")}
          >
            Cancel
          </button>
        </form>
      </div>
    </div>
  );
};

export default AddBrand;
