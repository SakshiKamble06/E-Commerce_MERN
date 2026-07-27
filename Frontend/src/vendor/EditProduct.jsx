import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";

import { getProductById, updateProduct } from "../api/productApi";

import { getAllCategories } from "../api/categoryApi";

import { getAllBrands } from "../api/brandApi";

const EditProduct = () => {
  const { id } = useParams();

  const navigate = useNavigate();

  const [categories, setCategories] = useState([]);

  const [brands, setBrands] = useState([]);

  const [mainImage, setMainImage] = useState(null);

  const [productImages, setProductImages] = useState([]);

  const [formData, setFormData] = useState({
    name: "",
    description: "",
    category_id: "",
    brand_id: "",
    price: "",
    discount: "",
    quantity: "",
  });

  useEffect(() => {
    loadProduct();

    loadCategoryBrand();
  }, []);

  const loadProduct = async () => {
    try {
      const res = await getProductById(id);

      const product = res.data.product;

      setFormData({
        name: product.name,

        description: product.description,

        category_id: product.category_id?._id,

        brand_id: product.brand_id?._id,

        price: product.price,

        discount: product.discount,

        quantity: product.quantity,
      });
    } catch (error) {
      console.log(error);
    }
  };

  const loadCategoryBrand = async () => {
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

      if (mainImage) {
        data.append("mainImage", mainImage);
      }

      for (let i = 0; i < productImages.length; i++) {
        data.append(
          "productImages",

          productImages[i],
        );
      }

      await updateProduct(id, data);

      navigate("/vendor/products");
    } catch (error) {
      console.log(error);
    }
  };

  return (
    <div className="container">
      <div className="card shadow p-4">
        <h2 className="fw-bold mb-4">Edit Product</h2>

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
              <label>Discount</label>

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
            <label>Change Main Image</label>

            <input
              type="file"
              className="form-control"
              onChange={(e) => setMainImage(e.target.files[0])}
            />
          </div>

          <div className="mb-3">
            <label>Change Product Images</label>

            <input
              type="file"
              multiple
              className="form-control"
              onChange={(e) => setProductImages(e.target.files)}
            />
          </div>

          <button className="btn btn-dark w-100">Update Product</button>
        </form>
      </div>
    </div>
  );
};

export default EditProduct;
