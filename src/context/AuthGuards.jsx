// src/components/AuthGuards.jsx
import { useContext } from "react";
import { Navigate, Outlet } from "react-router-dom";
import { UserContext } from "../context/UserContext";  // ✅ FIXED PATH

export function RequireAuth() {
  const { isAuthenticated } = useContext(UserContext);
  if (!isAuthenticated) return <Navigate to="/login" replace />;
  return <Outlet />;
}

export function RequireRole({ allowed }) {
  const { user } = useContext(UserContext);
  if (!user) return <Navigate to="/login" replace />;
  if (!allowed.includes(user.role)) return <Navigate to="/unauthorized" replace />;
  return <Outlet />;
}
