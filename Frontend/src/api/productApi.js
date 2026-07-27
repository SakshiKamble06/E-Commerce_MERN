import axiosInstance from "./axiosInstance";


// ================= CREATE PRODUCT =================

export const createProduct = async (formData) => {
  const response = await axiosInstance.post(
    "/product/createProduct",
    formData
  );

  return response.data;
};



// ================= GET ALL PRODUCTS =================

export const getAllProducts = async (params = {}) => {
  const response = await axiosInstance.get(
    "/product/getAllProducts",
    {
      params
    }
  );

  return response.data;
};



// ================= GET PRODUCT BY ID =================

export const getProductById = async (productId) => {
  const response = await axiosInstance.get(
    `/product/getProductById/${productId}`
  );

  return response.data;
};



// ================= UPDATE PRODUCT =================

export const updateProduct = async (
  productId,
  formData
) => {

  const response = await axiosInstance.put(
    `/product/updateProduct/${productId}`,
    formData
  );

  return response.data;
};



// ================= DELETE PRODUCT =================

export const deleteProduct = async (productId) => {

  const response = await axiosInstance.delete(
    `/product/deleteProduct/${productId}`
  );

  return response.data;
};



// ================= PRODUCTS BY CATEGORY =================

export const getProductsByCategory = async (
  categoryId
) => {

  const response = await axiosInstance.get(
    `/product/getProductsByCategory/${categoryId}`
  );

  return response.data;
};



// ================= PRODUCTS BY BRAND =================

export const getProductsByBrand = async (
  brandId
) => {

  const response = await axiosInstance.get(
    `/product/getProductsByBrand/${brandId}`
  );

  return response.data;
};



// ================= PRODUCTS BY VENDOR =================

export const getProductsByVendor = async (
  vendorId
) => {

  const response = await axiosInstance.get(
    `/product/getProductsByVendor/${vendorId}`
  );

  return response.data;
};



// ================= MY PRODUCTS (VENDOR) =================

export const getMyProducts = async () => {

  const response = await axiosInstance.get(
    "/product/getMyProducts"
  );

  return response.data;
};



// ================= FEATURED PRODUCTS =================

export const getFeaturedProducts = async () => {

  const response = await axiosInstance.get(
    "/product/getFeaturedProducts"
  );

  return response.data;
};



// ================= LATEST PRODUCTS =================

export const getLatestProducts = async () => {

  const response = await axiosInstance.get(
    "/product/getLatestProducts"
  );

  return response.data;
};



// ================= TOP RATED PRODUCTS =================

export const getTopRatedProducts = async () => {

  const response = await axiosInstance.get(
    "/product/getTopRatedProducts"
  );

  return response.data;
};



// ================= SEARCH PRODUCT =================

export const searchProduct = async (
  query
) => {

  const response = await axiosInstance.get(
    "/product/searchProduct",
    {
      params:{
        query
      }
    }
  );

  return response.data;
};