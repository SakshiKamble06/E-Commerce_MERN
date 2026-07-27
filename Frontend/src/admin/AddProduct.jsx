import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

import { createProduct } from "../api/productApi";

import { getAllCategories } from "../api/categoryApi";

import { getAllBrands } from "../api/brandApi";

const AddProduct = () => {
  const navigate = useNavigate();

  const [categories, setCategories] = useState([]);

  const [brands, setBrands] = useState([]);

  const [form, setForm] = useState({
    name: "",
    description: "",
    category_id: "",
    brand_id: "",
    price: "",
    discount: "",
    quantity: "",
  });

  const [mainImage, setMainImage] = useState(null);

  const [productImages, setProductImages] = useState([]);

  const [loading, setLoading] = useState(false);

  useEffect(() => {
    fetchData();
  }, []);

  const fetchData = async () => {
    try {
      const cat = await getAllCategories();

      const brand = await getAllBrands();

      setCategories(cat.data.categories);

      setBrands(brand.data.brands);
    } catch (error) {
      console.log(error);
    }
  };

  const handleChange = (e) => {
    setForm({
      ...form,

      [e.target.name]: e.target.value,
    });
  };

  const handleMultipleImages = (e) => {
    setProductImages(Array.from(e.target.files));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      setLoading(true);

      const formData = new FormData();

      Object.keys(form).forEach((key) => {
        formData.append(key, form[key]);
      });

      formData.append("mainImage", mainImage);

      productImages.forEach((image) => {
        formData.append("productImages", image);
      });

      await createProduct(formData);

      navigate("/admin/products");
    } catch (error) {
      console.log(error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="container mt-5">
      <div className="card shadow p-4">
        <h2 className="fw-bold mb-4">Add Product</h2>

        <form onSubmit={handleSubmit}>
          <div className="row">
            <div className="col-md-6 mb-3">
              <label className="form-label">Product Name</label>

              <input
                type="text"
                className="form-control"
                name="name"
                value={form.name}
                onChange={handleChange}
              />
            </div>

            <div className="col-md-6 mb-3">
              <label className="form-label">Category</label>

              <select
                className="form-select"
                name="category_id"
                value={form.category_id}
                onChange={handleChange}
              >
                <option value="">Select Category</option>

                {categories.map((item) => (
                  <option key={item._id} value={item._id}>
                    {item.categoryName}
                  </option>
                ))}
              </select>
            </div>

            <div className="col-md-6 mb-3">
              <label className="form-label">Brand</label>

              <select
                className="form-select"
                name="brand_id"
                value={form.brand_id}
                onChange={handleChange}
              >
                <option value="">Select Brand</option>

                {brands.map((item) => (
                  <option key={item._id} value={item._id}>
                    {item.brandName}
                  </option>
                ))}
              </select>
            </div>

            <div className="col-md-6 mb-3">
              <label>Price</label>

              <input
                type="number"
                className="form-control"
                name="price"
                value={form.price}
                onChange={handleChange}
              />
            </div>

            <div className="col-md-6 mb-3">
              <label>Discount %</label>

              <input
                type="number"
                className="form-control"
                name="discount"
                value={form.discount}
                onChange={handleChange}
              />
            </div>

            <div className="col-md-6 mb-3">
              <label>Quantity</label>

              <input
                type="number"
                className="form-control"
                name="quantity"
                value={form.quantity}
                onChange={handleChange}
              />
            </div>

            <div className="col-md-12 mb-3">
              <label>Description</label>

              <textarea
                className="form-control"
                rows="4"
                name="description"
                value={form.description}
                onChange={handleChange}
              />
            </div>

            <div className="col-md-6 mb-3">
              <label>Main Product Image</label>

              <input
                type="file"
                className="form-control"
                accept="image/*"
                onChange={(e) => setMainImage(e.target.files[0])}
              />
            </div>

            <div className="col-md-6 mb-3">
              <label>Multiple Images</label>

              <input
                type="file"
                className="form-control"
                multiple
                accept="image/*"
                onChange={handleMultipleImages}
              />
            </div>
          </div>

          <button className="btn btn-dark px-4" disabled={loading}>
            {loading ? "Creating..." : "Create Product"}
          </button>

          <button
            type="button"
            className="btn btn-secondary ms-2"
            onClick={() => navigate("/admin/products")}
          >
            Cancel
          </button>
        </form>
      </div>
    </div>
  );
};

export default AddProduct;
