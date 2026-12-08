import axiosInstance from "./axiosInstance";


// ================= CAN REVIEW PRODUCT =================

export const canReviewProduct = async (productId) => {

  const response = await axiosInstance.get(
    `/review/canReview/${productId}`
  );

  return response.data;
};



// ================= CREATE REVIEW =================

export const createReview = async (reviewData) => {

  const response = await axiosInstance.post(
    "/review/createReview",
    reviewData
  );

  return response.data;
};



// ================= GET PRODUCT REVIEWS =================

export const getProductReviews = async (productId) => {

  const response = await axiosInstance.get(
    `/review/getProductReviews/${productId}`
  );

  return response.data;
};



// ================= UPDATE REVIEW =================

export const updateReview = async (
  reviewId,
  reviewData
) => {

  const response = await axiosInstance.put(
    `/review/updateReview/${reviewId}`,
    reviewData
  );

  return response.data;
};



export const getAllReviews = async () => {
    const response = await axiosInstance.get("/review/getAllReviews");
    return response.data;
};

export const deleteReview = async (id) => {
    const response = await axiosInstance.delete(`/review/deleteReview/${id}`);
    return response.data;
};