import "../Css/AdminNav.css";

export default function AdminNav() {
  return (
    <nav className="adminNav">
      <h2>FixMyCity</h2>

      <div className="adminNavLinks">
        <a href="#dashboard">Dashboard</a>
        <a href="#issues">Issues</a>
        <a href="#users">Users</a>
      </div>

      <button className="adminLogoutButton">
        Logout
      </button>
    </nav>
  );
}