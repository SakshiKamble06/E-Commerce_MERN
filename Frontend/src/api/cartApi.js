import axiosInstance from "./axiosInstance";


// ================= ADD PRODUCT TO CART =================

export const addToCart = async (cartData) => {
  const response = await axiosInstance.post(
    "/cart/addToCart",
    cartData
  );

  return response.data;
};



// ================= GET CART =================

export const getCart = async () => {
  const response = await axiosInstance.get(
    "/cart/getCart"
  );

  return response.data;
};



// ================= INCREASE QUANTITY =================

export const increaseQuantity = async (productId) => {
  const response = await axiosInstance.put(
    `/cart/increaseQuantity/${productId}`
  );

  return response.data;
};



// ================= DECREASE QUANTITY =================

export const decreaseQuantity = async (productId) => {
  const response = await axiosInstance.put(
    `/cart/decreaseQuantity/${productId}`
  );

  return response.data;
};



// ================= UPDATE QUANTITY =================

export const updateQuantity = async (
  productId,
  quantity
) => {

  const response = await axiosInstance.put(
    `/cart/updateQuantity/${productId}`,
    {
      quantity
    }
  );

  return response.data;
};



// ================= REMOVE PRODUCT =================

export const removeProduct = async (
  productId
) => {

  const response = await axiosInstance.delete(
    `/cart/removeProduct/${productId}`
  );

  return response.data;
};



// ================= CLEAR CART =================

export const clearCart = async () => {

  const response = await axiosInstance.delete(
    "/cart/clearCart"
  );

  return response.data;
};