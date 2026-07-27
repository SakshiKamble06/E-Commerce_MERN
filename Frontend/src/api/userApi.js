import axiosInstance from "./axiosInstance";

// ================= GET ALL USERS =================

export const getAllUsers = async () => {
  const response = await axiosInstance.get("/user/getAllUsers");
  return response.data;
};

// ================= GET USER BY ID =================

export const getUserById = async (userId) => {
  const response = await axiosInstance.get(`/user/getUser/${userId}`);
  return response.data;
};

// ================= UPDATE PROFILE =================

export const updateProfile = async (profileData) => {
  const response = await axiosInstance.put(
    "/user/updateProfile",
    profileData
  );

  return response.data;
};

// ================= UPLOAD PROFILE IMAGE =================

export const uploadProfileImage = async (formData) => {
  const response = await axiosInstance.put(
    "/user/uploadProfileImage",
    formData,
    {
      headers: {
        "Content-Type": "multipart/form-data",
      },
    }
  );

  return response.data;
};

// ================= UPDATE USER ROLE =================

export const updateUserRole = async (userId, role) => {
  const response = await axiosInstance.put(
    `/user/updateRole/${userId}`,
    {
      role,
    }
  );

  return response.data;
};

// ================= UPDATE USER STATUS =================

export const updateUserStatus = async (userId, isActive) => {
  const response = await axiosInstance.put(
    `/user/updateStatus/${userId}`,
    {
      isActive,
    }
  );

  return response.data;
};

// ================= DELETE USER =================

export const deleteUser = async (userId) => {
  const response = await axiosInstance.delete(
    `/user/deleteUser/${userId}`
  );

  return response.data;
};