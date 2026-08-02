import React, { useEffect, useState } from "react";
import { toast } from "react-toastify";
import { Card, Table, Button } from "react-bootstrap";
import api from "../../api/axios.js";
import Loader from "../../components/Loader.jsx";
import StarRating from "../../components/StarRating.jsx";
import { resolveImage } from "../../utils/format.js";

const AdminReviews = () => {
  const [reviews, setReviews] = useState([]);
  const [loading, setLoading] = useState(true);

  const load = () => {
    setLoading(true);
    api
      .get("/api/reviews/getAllReviews")
      .then(({ data }) => setReviews(data.reviews || []))
      .catch(() => setReviews([]))
      .finally(() => setLoading(false));
  };

  useEffect(() => {
    load();
  }, []);

  const handleDelete = async (id) => {
    if (!window.confirm("Delete this review? This cannot be undone.")) return;
    try {
      await api.delete(`/api/reviews/admin/deleteReview/${id}`);
      toast.success("Review deleted");
      load();
    } catch (error) {
      toast.error(error?.response?.data?.message || "Could not delete review");
    }
  };

  const avgRating = reviews.length
    ? (reviews.reduce((sum, r) => sum + r.rating, 0) / reviews.length).toFixed(1)
    : "0.0";

  return (
    <Card className="card-shadow border-0 p-4">
      <div className="d-flex flex-wrap align-items-center justify-content-between mb-1">
        <h5 className="fw-semibold text-navy mb-0">Customer Reviews ({reviews.length})</h5>
        <span className="small text-muted">
          Average rating: <b className="text-gold">{avgRating} ★</b>
        </span>
      </div>
      <p className="text-muted small mb-3">Moderate feedback left by customers on your products.</p>

      {loading ? (
        <Loader />
      ) : (
        <div className="table-responsive">
          <Table hover className="align-middle small">
            <thead>
              <tr className="text-muted">
                <th>Customer</th>
                <th>Product</th>
                <th>Rating</th>
                <th>Comment</th>
                <th></th>
              </tr>
            </thead>
            <tbody>
              {reviews.map((review) => (
                <tr key={review._id} className="review-card">
                  <td>
                    <div className="d-flex align-items-center gap-2">
                      <img
                        src={review.user?.profileImage ? resolveImage(review.user.profileImage) : "https://cdn-icons-png.flaticon.com/512/149/149071.png"}
                        width={36}
                        height={36}
                        className="rounded-circle"
                        alt={review.user?.name || "Customer"}
                        style={{ objectFit: "cover" }}
                      />
                      <div>
                        <div className="fw-semibold">{review.user?.name || "Unknown"}</div>
                        <div className="text-muted" style={{ fontSize: "11px" }}>{review.user?.email}</div>
                      </div>
                    </div>
                  </td>
                  <td className="line-clamp-1" style={{ maxWidth: "180px" }}>{review.product?.name || "—"}</td>
                  <td><StarRating rating={review.rating} /></td>
                  <td className="line-clamp-2" style={{ maxWidth: "320px" }}>{review.comment}</td>
                  <td className="text-end">
                    <Button size="sm" variant="outline-danger" onClick={() => handleDelete(review._id)}>
                      Delete
                    </Button>
                  </td>
                </tr>
              ))}
              {reviews.length === 0 && (
                <tr><td colSpan={5} className="text-center text-muted py-4">No reviews yet.</td></tr>
              )}
            </tbody>
          </Table>
        </div>
      )}
    </Card>
  );
};

export default AdminReviews;
