import React, { createContext, useContext, useEffect, useState, useCallback } from "react";
import { useDispatch } from "react-redux";
import { toast } from "react-toastify";
import api from "../api/axios.js";
import { fetchCart as fetchCartThunk, resetCart } from "../redux/cartSlice.js";

const AppContext = createContext(null);

export const AppProvider = ({ children }) => {
  const dispatch = useDispatch();
  const [user, setUser] = useState(null);
  const [token, setToken] = useState(() => localStorage.getItem("token"));
  const [authChecked, setAuthChecked] = useState(false);
  const [categories, setCategories] = useState([]);
  const [brands, setBrands] = useState([]);
  const [wishlist, setWishlist] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem("wishlist") || "[]");
    } catch {
      return [];
    }
  });

  // ---------------- AUTH ----------------

  const fetchMe = useCallback(async () => {
    try {
      const { data } = await api.get("/api/auth/getUserInfo");
      setUser(data.user);
    } catch {
      localStorage.removeItem("token");
      setToken(null);
      setUser(null);
    } finally {
      setAuthChecked(true);
    }
  }, []);

  useEffect(() => {
    if (token) {
      fetchMe();
    } else {
      setAuthChecked(true);
    }
  }, [token, fetchMe]);

  const login = async (email, password) => {
    const { data } = await api.post("/api/auth/login", { email, password });
    localStorage.setItem("token", data.token);
    setToken(data.token);
    setUser(data.user);
    return data;
  };

  const register = async (formData) => {
    // formData is a FormData instance (supports optional profile image)
    const { data } = await api.post("/api/auth/register", formData, {
      headers: { "Content-Type": "multipart/form-data" },
    });
    return data;
  };

  const logout = () => {
    localStorage.removeItem("token");
    setToken(null);
    setUser(null);
    dispatch(resetCart());
    toast.info("Logged out");
  };

  // ---------------- CART (managed via Redux — see redux/cartSlice.js) ----------------

  useEffect(() => {
    if (user?.role === "customer") {
      dispatch(fetchCartThunk());
    }
  }, [user, dispatch]);

  // ---------------- CATALOG (categories / brands, loaded once) ----------------

  useEffect(() => {
    api
      .get("/api/categories/getActiveCategories")
      .then(({ data }) => setCategories(data.categories || []))
      .catch(() => {});
    api
      .get("/api/brands/getAllBrands")
      .then(({ data }) => setBrands(data.brands || []))
      .catch(() => {});
  }, []);

  // ---------------- WISHLIST (stored locally per browser) ----------------

  const toggleWishlist = (product) => {
    setWishlist((prev) => {
      const exists = prev.some((p) => p._id === product._id);
      const next = exists
        ? prev.filter((p) => p._id !== product._id)
        : [...prev, product];
      localStorage.setItem("wishlist", JSON.stringify(next));
      toast[exists ? "info" : "success"](
        exists ? "Removed from wishlist" : "Added to wishlist"
      );
      return next;
    });
  };

  const isInWishlist = (productId) => wishlist.some((p) => p._id === productId);

  const wishlistCount = wishlist.length;

  const value = {
    user,
    token,
    authChecked,
    login,
    register,
    logout,
    fetchMe,
    categories,
    brands,
    wishlist,
    wishlistCount,
    toggleWishlist,
    isInWishlist,
  };

  return <AppContext.Provider value={value}>{children}</AppContext.Provider>;
};

export const useApp = () => {
  const ctx = useContext(AppContext);
  if (!ctx) throw new Error("useApp must be used within AppProvider");
  return ctx;
};
