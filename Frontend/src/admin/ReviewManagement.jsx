import { useEffect, useState } from "react";

import { getAllReviews, deleteReview } from "../api/reviewApi";

import Loader from "../components/Loader";

const ReviewManagement = () => {
  const [reviews, setReviews] = useState([]);

  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchReviews();
  }, []);

  const fetchReviews = async () => {
    try {
      const res = await getAllReviews();

        setReviews(res.reviews);
    } catch (error) {
      console.log(error);
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async (id) => {
    if (!window.confirm("Delete review?")) return;

    try {
      await deleteReview(id);

      fetchReviews();
    } catch (error) {
      console.log(error);
    }
  };

  if (loading) {
    return <Loader />;
  }

  return (
    <div className="container-fluid">
      <h2 className="fw-bold mb-4">Review Management</h2>

      <div className="card shadow p-3">
        <div className="table-responsive">
          <table className="table table-hover align-middle">
            <thead className="table-dark">
              <tr>
                <th>User</th>

                <th>Product</th>

                <th>Rating</th>

                <th>Comment</th>

                <th>Action</th>
              </tr>
            </thead>

            <tbody>
              {reviews.map((review) => (
                <tr key={review._id}>
                  <td>
                    <div className="d-flex align-items-center">
                      <img
                        src={
                          review.user?.profileImage
                            ? `http://localhost:5000${review.user.profileImage}`
                            : "https://cdn-icons-png.flaticon.com/512/149/149071.png"
                        }
                        width="40"
                        height="40"
                        className="rounded-circle me-2"
                      />

                      <div>
                        <h6 className="mb-0">{review.user?.name}</h6>

                        <small>{review.user?.email}</small>
                      </div>
                    </div>
                  </td>

                  <td>{review.product?.name}</td>

                  <td>
                    <span className="text-warning">
                      {Array.from({
                        length: review.rating,
                      }).map((_, index) => (
                        <span key={index}>★</span>
                      ))}
                    </span>
                  </td>

                  <td>{review.comment}</td>

                  <td>
                    <button
                      className="btn btn-danger btn-sm"
                      onClick={() => handleDelete(review._id)}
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

export default ReviewManagement;
