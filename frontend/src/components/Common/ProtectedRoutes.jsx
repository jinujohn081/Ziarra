import React from "react";
import { useSelector } from "react-redux";
import { Navigate, useLocation } from "react-router-dom";

const ProtectedRoutes = ({ children, role }) => {
  const { user, loading } = useSelector((state) => state.auth);
  const location = useLocation();

  // 🔴 Show nothing (or spinner) while auth is being checked
  if (loading) {
    return null; // or return <LoadingSpinner />;
  }

  // 🔴 Not logged in → go to login
  if (!user) {
    return (
      <Navigate
        to="/login"
        replace
        state={{ from: location }} // optional: return back after login
      />
    );
  }

  // 🔴 Role check (safe + case insensitive)
  if (role && user.role?.toLowerCase() !== role.toLowerCase()) {
    return <Navigate to="/" replace />;
  }

  // ✅ Authorized
  return children;
};

export default ProtectedRoutes;
