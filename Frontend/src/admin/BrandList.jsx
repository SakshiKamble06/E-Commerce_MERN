import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

import { getAllBrands, deleteBrand } from "../api/brandApi";

import Loader from "../components/Loader";

const BrandList = () => {
  const navigate = useNavigate();

  const [brands, setBrands] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchBrands();
  }, []);

  const fetchBrands = async () => {
    try {
      const res = await getAllBrands();

      setBrands(res.data.brands);
    } catch (error) {
      console.log(error);
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async (id) => {
    if (!window.confirm("Delete brand?")) return;

    try {
      await deleteBrand(id);

      fetchBrands();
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
        <h2 className="fw-bold">Brand Management</h2>

        <button
          className="btn btn-dark"
          onClick={() => navigate("/admin/add-brand")}
        >
          + Add Brand
        </button>
      </div>

      <div className="card shadow p-3">
        <div className="table-responsive">
          <table className="table table-hover align-middle">
            <thead className="table-dark">
              <tr>
                <th>Image</th>

                <th>Brand Name</th>

                <th>Created By</th>

                <th>Created Date</th>

                <th>Action</th>
              </tr>
            </thead>

            <tbody>
              {brands.map((brand) => (
                <tr key={brand._id}>
                  <td>
                    <img
                      src={`http://localhost:5000${brand.brandImage}`}
                      width="70"
                      height="70"
                      className="rounded"
                      alt={brand.brandName}
                    />
                  </td>

                  <td>
                    <h6 className="mb-0">{brand.brandName}</h6>
                  </td>

                  <td>{brand.createdBy?.name || "Admin"}</td>

                  <td>{new Date(brand.createdAt).toLocaleDateString()}</td>

                  <td>
                    <button
                      className="btn btn-warning btn-sm me-2"
                      onClick={() => navigate(`/admin/edit-brand/${brand._id}`)}
                    >
                      Edit
                    </button>

                    <button
                      className="btn btn-danger btn-sm"
                      onClick={() => handleDelete(brand._id)}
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

export default BrandList;
