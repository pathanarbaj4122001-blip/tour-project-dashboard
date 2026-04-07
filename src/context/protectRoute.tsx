import { useContext } from "react";
import { Navigate, Outlet } from "react-router-dom";
import { AuthContext } from "./authContext";

export const ProtectedRoute = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error("ProtectedRoute must be used within an AuthProvider");
  }
  const { auth, loading } = context;

  if (loading) return <div>Checking authentication...</div>;

  return auth ? <Outlet /> : <Navigate to="/" replace />;
};