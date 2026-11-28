import { Navigate } from "react-router-dom";
import { getAuthState } from "../utils/auth";

// 1. Citizen Route: Only logged-in citizens
// If not logged in -> /login; If admin -> /adminDashboard
export function CitizenRoute({ children }) {
  const { isAuthenticated, isAdmin } = getAuthState();

  if (!isAuthenticated) {
    return <Navigate to="/login" replace />;
  }

  if (isAdmin) {
    return <Navigate to="/adminDashboard" replace />;
  }

  return children;
}

// 2. Admin Route: Only logged-in administrators
// If not logged in -> /login; If citizen -> /userDashboard
export function AdminRoute({ children }) {
  const { isAuthenticated, isAdmin } = getAuthState();

  if (!isAuthenticated) {
    return <Navigate to="/login" replace />;
  }

  if (!isAdmin) {
    return <Navigate to="/userDashboard" replace />;
  }

  return children;
}

// 3. Protected Route: Any logged-in user (Citizen or Admin)
export function ProtectedRoute({ children }) {
  const { isAuthenticated } = getAuthState();

  if (!isAuthenticated) {
    return <Navigate to="/login" replace />;
  }

  return children;
}

// 4. Guest Route: Only unauthenticated guests
// If logged in, redirects directly to user or admin dashboard
export function GuestRoute({ children }) {
  const { isAuthenticated, isAdmin } = getAuthState();

  if (isAuthenticated) {
    return (
      <Navigate
        to={isAdmin ? "/adminDashboard" : "/userDashboard"}
        replace
      />
    );
  }

  return children;
}

// 5. Fallback Route: Catch-all for any unknown/manual URL
export function FallbackRoute() {
  const { isAuthenticated, isAdmin } = getAuthState();

  if (!isAuthenticated) {
    return <Navigate to="/" replace />;
  }

  return (
    <Navigate
      to={isAdmin ? "/adminDashboard" : "/userDashboard"}
      replace
    />
  );
}
