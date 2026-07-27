import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

import { createProduct } from "../api/productApi";

import { getAllCategories } from "../api/categoryApi";

import { getAllBrands } from "../api/brandApi";

const AddProduct = () => {
  const navigate = useNavigate();

  const [categories, setCategories] = useState([]);

  const [brands, setBrands] = useState([]);

  const [formData, setFormData] = useState({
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

  useEffect(() => {
    loadData();
  }, []);

  const loadData = async () => {
    try {
      const categoryRes = await getAllCategories();

      const brandRes = await getAllBrands();

      setCategories(categoryRes.data.categories);

      setBrands(brandRes.data.brands);
    } catch (error) {
      console.log(error);
    }
  };

  const handleChange = (e) => {
    setFormData({
      ...formData,

      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      const data = new FormData();

      Object.keys(formData).forEach((key) => {
        data.append(key, formData[key]);
      });

      data.append("mainImage", mainImage);

      for (let i = 0; i < productImages.length; i++) {
        data.append(
          "productImages",

          productImages[i],
        );
      }

      await createProduct(data);

      navigate("/vendor/products");
    } catch (error) {
      console.log(error);
    }
  };

  return (
    <div className="container">
      <div className="card shadow p-4">
        <h2 className="fw-bold mb-4">Add Product</h2>

        <form onSubmit={handleSubmit}>
          <div className="mb-3">
            <label>Product Name</label>

            <input
              className="form-control"
              name="name"
              value={formData.name}
              onChange={handleChange}
            />
          </div>

          <div className="mb-3">
            <label>Description</label>

            <textarea
              className="form-control"
              name="description"
              value={formData.description}
              onChange={handleChange}
            />
          </div>

          <div className="row">
            <div className="col-md-6 mb-3">
              <label>Category</label>

              <select
                className="form-select"
                name="category_id"
                value={formData.category_id}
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
              <label>Brand</label>

              <select
                className="form-select"
                name="brand_id"
                value={formData.brand_id}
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
          </div>

          <div className="row">
            <div className="col-md-4 mb-3">
              <label>Price</label>

              <input
                type="number"
                className="form-control"
                name="price"
                value={formData.price}
                onChange={handleChange}
              />
            </div>

            <div className="col-md-4 mb-3">
              <label>Discount %</label>

              <input
                type="number"
                className="form-control"
                name="discount"
                value={formData.discount}
                onChange={handleChange}
              />
            </div>

            <div className="col-md-4 mb-3">
              <label>Quantity</label>

              <input
                type="number"
                className="form-control"
                name="quantity"
                value={formData.quantity}
                onChange={handleChange}
              />
            </div>
          </div>

          <div className="mb-3">
            <label>Main Image</label>

            <input
              type="file"
              className="form-control"
              onChange={(e) => setMainImage(e.target.files[0])}
            />
          </div>

          <div className="mb-3">
            <label>Multiple Images</label>

            <input
              type="file"
              multiple
              className="form-control"
              onChange={(e) => setProductImages(e.target.files)}
            />
          </div>

          <button className="btn btn-dark w-100">Create Product</button>
        </form>
      </div>
    </div>
  );
};

export default AddProduct;
