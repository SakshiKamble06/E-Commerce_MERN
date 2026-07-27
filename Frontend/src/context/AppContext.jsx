import React, { createContext, useContext, useEffect, useState, useCallback } from "react";
import { toast } from "react-toastify";
import api from "../api/axios.js";

const AppContext = createContext(null);

export const AppProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [token, setToken] = useState(() => localStorage.getItem("token"));
  const [cart, setCart] = useState({ products: [] });
  const [authChecked, setAuthChecked] = useState(false);
  const [categories, setCategories] = useState([]);
  const [brands, setBrands] = useState([]);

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
    setCart({ products: [] });
    toast.info("Logged out");
  };

  // ---------------- CART ----------------

  const fetchCart = useCallback(async () => {
    if (!token) return;
    try {
      const { data } = await api.get("/api/cart/getCart");
      setCart(data.cart || { products: [] });
    } catch {
      // customer-only route; ignore for non-customers
    }
  }, [token]);

  useEffect(() => {
    if (user?.role === "customer") {
      fetchCart();
    }
  }, [user, fetchCart]);

  const addToCart = async (product_id, quantity = 1) => {
    if (!token) {
      toast.info("Please log in to add items to your cart");
      return false;
    }
    try {
      const { data } = await api.post("/api/cart/addToCart", { product_id, quantity });
      setCart(data.cart);
      toast.success("Added to cart");
      return true;
    } catch (error) {
      toast.error(error?.response?.data?.message || "Could not add to cart");
      return false;
    }
  };

  const increaseQuantity = async (productId) => {
    const { data } = await api.put(`/api/cart/increaseQuantity/${productId}`);
    setCart(data.cart);
  };

  const decreaseQuantity = async (productId) => {
    const { data } = await api.put(`/api/cart/decreaseQuantity/${productId}`);
    setCart(data.cart);
  };

  const removeFromCart = async (productId) => {
    const { data } = await api.delete(`/api/cart/removeProduct/${productId}`);
    setCart(data.cart);
    toast.info("Removed from cart");
  };

  const clearCart = async () => {
    const { data } = await api.delete("/api/cart/clearCart");
    setCart(data.cart);
  };

  const cartCount = (cart?.products || []).reduce((sum, item) => sum + item.quantity, 0);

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

  const value = {
    user,
    token,
    authChecked,
    login,
    register,
    logout,
    fetchMe,
    cart,
    cartCount,
    fetchCart,
    addToCart,
    increaseQuantity,
    decreaseQuantity,
    removeFromCart,
    clearCart,
    categories,
    brands,
  };

  return <AppContext.Provider value={value}>{children}</AppContext.Provider>;
};

export const useApp = () => {
  const ctx = useContext(AppContext);
  if (!ctx) throw new Error("useApp must be used within AppProvider");
  return ctx;
};
