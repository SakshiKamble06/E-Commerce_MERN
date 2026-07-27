import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { toast } from "react-toastify";
import {
  getAllCategories,
  deleteCategory,
  updateCategoryStatus,
} from "../api/categoryApi";
import Loader from "../components/Loader";

const Category = () => {
  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(true);

  const fetchCategories = async () => {
    try {
      const res = await getAllCategories();

      if (res.data.success) {
        setCategories(res.data.categories);
      }
    } catch (error) {
      toast.error(error.response?.data?.message || "Failed to load categories");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchCategories();
  }, []);

  const handleDelete = async (id) => {
    if (!window.confirm("Delete this category?")) return;

    try {
      const res = await deleteCategory(id);

      if (res.data.success) {
        toast.success(res.data.message);
        fetchCategories();
      }
    } catch (error) {
      toast.error(error.response?.data?.message);
    }
  };

  const handleStatus = async (id, status) => {
    try {
      const res = await updateCategoryStatus(id, {
        isActive: !status,
      });

      if (res.data.success) {
        toast.success(res.data.message);
        fetchCategories();
      }
    } catch (error) {
      toast.error(error.response?.data?.message);
    }
  };

  if (loading) return <Loader />;

  return (
    <div className="container py-4">
      <div className="d-flex justify-content-between align-items-center mb-4">
        <h3>Category Management</h3>

        <Link to="/admin/categories/add" className="btn btn-primary">
          Add Category
        </Link>
      </div>

      <div className="table-responsive">
        <table className="table table-bordered table-hover align-middle">
          <thead className="table-dark">
            <tr>
              <th>#</th>

              <th>Image</th>

              <th>Name</th>

              <th>Status</th>

              <th>Created By</th>

              <th>Actions</th>
            </tr>
          </thead>

          <tbody>
            {categories.length === 0 ? (
              <tr>
                <td colSpan="6" className="text-center">
                  No Categories Found
                </td>
              </tr>
            ) : (
              categories.map((item, index) => (
                <tr key={item._id}>
                  <td>{index + 1}</td>

                  <td>
                    <img
                      src={`http://localhost:5000${item.categoryImage}`}
                      alt={item.categoryName}
                      width="60"
                      height="60"
                      className="rounded"
                    />
                  </td>

                  <td>{item.categoryName}</td>

                  <td>
                    <span
                      className={`badge ${item.isActive ? "bg-success" : "bg-danger"}`}
                    >
                      {item.isActive ? "Active" : "Inactive"}
                    </span>
                  </td>

                  <td>{item.createdBy?.name}</td>

                  <td>
                    <button
                      className="btn btn-sm btn-warning me-2"
                      onClick={() => handleStatus(item._id, item.isActive)}
                    >
                      {item.isActive ? "Deactivate" : "Activate"}
                    </button>

                    <button
                      className="btn btn-sm btn-danger"
                      onClick={() => handleDelete(item._id)}
                    >
                      Delete
                    </button>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default Category;
