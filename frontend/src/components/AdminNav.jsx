import "../Css/AdminNav.css";
import { useNavigate } from "react-router-dom";

export default function AdminNav() {
  const navigate = useNavigate();

  const handleLogout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("user");
    navigate("/login", { replace: true });
  };

  return (
    <nav className="adminNav">
      <h2>FixMyCity</h2>

      <div className="adminNavLinks">
        <a href="#dashboard">Dashboard</a>
        <a href="#issues">Issues</a>
        <a href="#users">Users</a>
      </div>

      <button className="adminLogoutButton" onClick={handleLogout}>
        Logout
      </button>
    </nav>
  );
}