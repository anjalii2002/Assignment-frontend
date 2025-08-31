
import React from "react";
import { Navigate } from "react-router-dom";

export default function ProtectedRoute({ children, requiredRole }) {
  const token = localStorage.getItem("accessToken");
  const role = localStorage.getItem("role"); // Assume you store role on login

  if (!token) {
    return <Navigate to="/login" replace />;
  }

  if (requiredRole && role !== requiredRole) {
    return <Navigate to="/user/dashboard" replace />; // redirect if role mismatch
  }

  return children;
}

