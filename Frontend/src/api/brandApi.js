import axiosInstance from "./axiosInstance";


// ================= CREATE BRAND =================

export const createBrand = async (formData) => {
  const response = await axiosInstance.post(
    "/brand/createBrand",
    formData
  );

  return response.data;
};



// ================= GET ALL BRANDS =================

export const getAllBrands = async () => {
  const response = await axiosInstance.get(
    "/brand/getAllBrands"
  );

  return response.data;
};



// ================= GET SINGLE BRAND =================

export const getSingleBrand = async (id) => {
  const response = await axiosInstance.get(
    `/brand/getSingleBrand/${id}`
  );

  return response.data;
};



// ================= UPDATE BRAND =================

export const updateBrand = async (id, formData) => {
  const response = await axiosInstance.put(
    `/brand/updateBrand/${id}`,
    formData
  );

  return response.data;
};



// ================= DELETE BRAND =================

export const deleteBrand = async (id) => {
  const response = await axiosInstance.delete(
    `/brand/deleteBrand/${id}`
  );

  return response.data;
};