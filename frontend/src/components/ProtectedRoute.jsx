import { Navigate } from "react-router-dom";

// Must be logged in to access
export function ProtectedRoute({ children }) {
  const token = localStorage.getItem("token");

  if (!token) {
    return <Navigate to="/login" replace />;
  }

  return children;
}

// Must be logged in AND be an admin
export function AdminRoute({ children }) {
  const token = localStorage.getItem("token");
  const user = JSON.parse(localStorage.getItem("user") || "{}");

  if (!token) {
    return <Navigate to="/login" replace />;
  }

  if ((user.role || "").toLowerCase() !== "admin") {
    return <Navigate to="/userDashboard" replace />;
  }

  return children;
}

// If already logged in, redirect away from login/signup
export function GuestRoute({ children }) {
  const token = localStorage.getItem("token");
  const user = JSON.parse(localStorage.getItem("user") || "{}");

  if (token) {
    const isAdmin = (user.role || "").toLowerCase() === "admin";
    return <Navigate to={isAdmin ? "/adminDashboard" : "/userDashboard"} replace />;
  }

  return children;
}
