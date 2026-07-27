import axiosInstance from "./axiosInstance";

// ================= REGISTER =================

export const registerUser = async (userData) => {
  const response = await axiosInstance.post(
    "/auth/register",
    userData
  );

  return response.data;
};

// ================= LOGIN =================

export const loginUser = async (loginData) => {
  const response = await axiosInstance.post(
    "/auth/login",
    loginData
  );

  return response.data;
};

// ================= GET USER INFO =================

export const getUserInfo = async () => {
  const response = await axiosInstance.get(
    "/auth/getUserInfo"
  );

  return response.data;
};

// ================= CHANGE PASSWORD =================

export const changePassword = async (passwordData) => {
  const response = await axiosInstance.put(
    "/auth/changePassword",
    passwordData
  );

  return response.data;
};

// ================= FORGOT PASSWORD =================

export const forgotPassword = async (emailData) => {
  const response = await axiosInstance.post(
    "/auth/forgotPassword",
    emailData
  );

  return response.data;
};

// ================= RESET PASSWORD =================

export const resetPassword = async (resetData) => {
  const response = await axiosInstance.post(
    "/auth/resetPassword",
    resetData
  );

  return response.data;
};