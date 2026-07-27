import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

import { getMyProducts, deleteProduct } from "../api/productApi";

import Loader from "../components/Loader";

const VendorProducts = () => {
  const navigate = useNavigate();

  const [products, setProducts] = useState([]);

  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchProducts();
  }, []);

  const fetchProducts = async () => {
    try {
      const res = await getMyProducts();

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
        <h2 className="fw-bold">My Products</h2>

        <button
          className="btn btn-dark"
          onClick={() => navigate("/vendor/add-product")}
        >
          + Add Product
        </button>
      </div>

      <div className="row">
        {products.map((product) => (
          <div className="col-lg-4 col-md-6 mb-4" key={product._id}>
            <div className="card shadow h-100">
              <img
                src={`http://localhost:5000${product.mainImage}`}
                className="card-img-top"
                height="220"
                style={{
                  objectFit: "cover",
                }}
                alt={product.name}
              />

              <div className="card-body">
                <h5 className="fw-bold">{product.name}</h5>

                <p className="text-muted">
                  {product.description.substring(0, 80)}...
                </p>

                <h6>Price: ₹{product.price}</h6>

                <h6>
                  Discount:
                  <span className="text-success">{product.discount}%</span>
                </h6>

                <span
                  className={`badge ${
                    product.quantity > 0 ? "bg-success" : "bg-danger"
                  }`}
                >
                  {product.quantity > 0
                    ? `${product.quantity} Available`
                    : "Out Of Stock"}
                </span>

                <div className="mt-3">
                  <button
                    className="btn btn-warning btn-sm me-2"
                    onClick={() =>
                      navigate(`/vendor/edit-product/${product._id}`)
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
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default VendorProducts;
