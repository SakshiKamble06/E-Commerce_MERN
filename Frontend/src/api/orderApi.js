import axiosInstance from "./axiosInstance";


// ================= CREATE ORDER =================

export const createOrder = async (orderData) => {
  const response = await axiosInstance.post(
    "/order/createOrder",
    orderData
  );

  return response.data;
};



// ================= GET MY ORDERS =================

export const getMyOrders = async () => {
  const response = await axiosInstance.get(
    "/order/getMyOrders"
  );

  return response.data;
};



// ================= GET ORDER BY ID =================

export const getOrderById = async (orderId) => {
  const response = await axiosInstance.get(
    `/order/getOrderById/${orderId}`
  );

  return response.data;
};



// ================= CANCEL ORDER =================

export const cancelOrder = async (orderId) => {
  const response = await axiosInstance.put(
    `/order/cancelOrder/${orderId}`
  );

  return response.data;
};



// ================= GET ALL ORDERS (ADMIN) =================

export const getAllOrders = async () => {
  const response = await axiosInstance.get(
    "/order/getAllOrders"
  );

  return response.data;
};



// ================= UPDATE ORDER STATUS =================

export const updateOrderStatus = async (
  orderId,
  orderStatus
) => {

  const response = await axiosInstance.put(
    `/order/updateOrderStatus/${orderId}`,
    {
      orderStatus
    }
  );

  return response.data;
};



// ================= GET VENDOR ORDERS =================

export const getVendorOrders = async () => {

  const response = await axiosInstance.get(
    "/order/getVendorOrders"
  );

  return response.data;
};