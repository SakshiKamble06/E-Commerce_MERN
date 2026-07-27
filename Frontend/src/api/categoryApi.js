import axiosInstance from "./axiosInstance";


// ================= CREATE CATEGORY =================

export const createCategory = async (formData) => {
  const response = await axiosInstance.post(
    "/category/createCategory",
    formData
  );

  return response.data;
};



// ================= GET ALL CATEGORIES =================

export const getAllCategories = async () => {
  const response = await axiosInstance.get(
    "/category/getAllCategories"
  );

  return response.data;
};



// ================= GET ACTIVE CATEGORIES =================

export const getActiveCategories = async () => {
  const response = await axiosInstance.get(
    "/category/getActiveCategories"
  );

  return response.data;
};



// ================= GET CATEGORY BY ID =================

export const getCategoryById = async (categoryId) => {
  const response = await axiosInstance.get(
    `/category/getCategoryById/${categoryId}`
  );

  return response.data;
};



// ================= UPDATE CATEGORY =================

export const updateCategory = async (
  categoryId,
  formData
) => {
  const response = await axiosInstance.put(
    `/category/updateCategory/${categoryId}`,
    formData
  );

  return response.data;
};



// ================= DELETE CATEGORY =================

export const deleteCategory = async (categoryId) => {
  const response = await axiosInstance.delete(
    `/category/deleteCategory/${categoryId}`
  );

  return response.data;
};



// ================= UPDATE CATEGORY STATUS =================

export const updateCategoryStatus = async (
  categoryId,
  isActive
) => {
  const response = await axiosInstance.put(
    `/category/updateCategoryStatus/${categoryId}`,
    {
      isActive,
    }
  );

  return response.data;
};