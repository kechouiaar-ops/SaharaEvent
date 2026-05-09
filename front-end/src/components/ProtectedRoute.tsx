import { Navigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

import React from "react";

interface ProtectedRouteProps {
  children: React.ReactNode;
  role: string;
}

export default function ProtectedRoute({ children, role }: ProtectedRouteProps) {
  const { user } = useAuth();

  if (!user || user.role !== role) {
    return <Navigate to="/" />;
  }

  return children;
}