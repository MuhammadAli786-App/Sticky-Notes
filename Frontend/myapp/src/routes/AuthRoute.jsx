// src/components/PublicRoute.jsx
import React from "react";
import { Navigate, Outlet } from "react-router-dom";

const AuthRoute = () => {
  const token = localStorage.getItem("token");

  // agar token already hai, to dashboard bhej do
  return token ? <Navigate to="/dashboard" replace /> : <Outlet />;
};

export default AuthRoute ;
