// src/components/PrivateRoute.jsx
import React from "react";
import { Navigate, Outlet } from "react-router-dom";

const PrivateRoute = () => {
  const token = localStorage.getItem("token");

  // agar token hai to andar jao, warna login page pe bhej do
  return token ? <Outlet /> : <Navigate to="/" replace />;
};

export default PrivateRoute;
