import React from "react";
import { Navigate, useLocation } from "react-router-dom";
import { useApp } from "../context/AppContext.jsx";
import Loader from "./Loader.jsx";

// roles: optional array of allowed roles, e.g. ["admin"] or ["admin", "vendor"].
// If omitted, any logged-in user is allowed.
const ProtectedRoute = ({ children, roles, adminOnly = false }) => {
  const { user, authChecked } = useApp();
  const location = useLocation();

  if (!authChecked) return <Loader label="Checking your session..." />;

  if (!user) {
    return <Navigate to="/login" state={{ from: location }} replace />;
  }

  const allowedRoles = roles || (adminOnly ? ["admin"] : null);

  if (allowedRoles && !allowedRoles.includes(user.role)) {
    return <Navigate to="/" replace />;
  }

  return children;
};

export default ProtectedRoute;
