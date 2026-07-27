import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

import { getAllProducts, deleteProduct } from "../api/productApi";

import Loader from "../components/Loader";

const ProductList = () => {
  const navigate = useNavigate();

  const [products, setProducts] = useState([]);

  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchProducts();
  }, []);

  const fetchProducts = async () => {
    try {
      const res = await getAllProducts();

      setProducts(res.data.products);
    } catch (error) {
      console.log(error);
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async (id) => {
    if (!window.confirm("Delete product?")) return;

    try {
      await deleteProduct(id);

      fetchProducts();
    } catch (error) {
      console.log(error);
    }
  };

  if (loading) {
    return <Loader />;
  }

  return (
    <div className="container-fluid">
      <div className="d-flex justify-content-between align-items-center mb-4">
        <h2 className="fw-bold">Product Management</h2>

        <button
          className="btn btn-dark"
          onClick={() => navigate("/admin/add-product")}
        >
          + Add Product
        </button>
      </div>

      <div className="card shadow p-3">
        <div className="table-responsive">
          <table className="table table-hover align-middle">
            <thead className="table-dark">
              <tr>
                <th>Image</th>

                <th>Product</th>

                <th>Category</th>

                <th>Brand</th>

                <th>Price</th>

                <th>Stock</th>

                <th>Vendor</th>

                <th>Action</th>
              </tr>
            </thead>

            <tbody>
              {products.map((product) => (
                <tr key={product._id}>
                  <td>
                    <img
                      src={`http://localhost:5000${product.mainImage}`}
                      width="70"
                      height="70"
                      className="rounded"
                      alt={product.name}
                    />
                  </td>

                  <td>
                    <h6 className="mb-1">{product.name}</h6>

                    <small className="text-muted">
                      Discount:
                      {product.discount}%
                    </small>
                  </td>

                  <td>{product.category_id?.categoryName}</td>

                  <td>{product.brand_id?.brandName}</td>

                  <td>₹{product.price}</td>

                  <td>
                    <span
                      className={`badge ${
                        product.quantity > 0 ? "bg-success" : "bg-danger"
                      }`}
                    >
                      {product.quantity > 0
                        ? product.quantity + " Available"
                        : "Out Of Stock"}
                    </span>
                  </td>

                  <td>{product.createdBy?.name || "Vendor"}</td>

                  <td>
                    <button
                      className="btn btn-warning btn-sm me-2"
                      onClick={() =>
                        navigate(`/admin/edit-product/${product._id}`)
                      }
                    >
                      Edit
                    </button>

                    <button
                      className="btn btn-danger btn-sm"
                      onClick={() => handleDelete(product._id)}
                    >
                      Delete
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default ProductList;
