// Safe helper to read auth state from localStorage
export const getAuthState = () => {
  const token = localStorage.getItem("token");
  let user = null;
  try {
    user = JSON.parse(localStorage.getItem("user") || "null");
  } catch {
    user = null;
  }
  const role = (user?.role || "").toLowerCase().trim();
  const isAdmin = role === "admin";
  const isAuthenticated = Boolean(token && user);
  return { token, user, role, isAdmin, isAuthenticated };
};
