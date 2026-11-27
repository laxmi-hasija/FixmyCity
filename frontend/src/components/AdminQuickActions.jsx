import "../Css/AdminQuickActions.css";
import { useNavigate } from "react-router-dom";

export default function AdminQuickActions() {
  const navigate = useNavigate();

  return (
    <section className="adminQuickActions">
      <h2>Quick Actions</h2>

      <div className="quickActionCards">
        <button onClick={() => navigate("/manageissues")}>Manage Issues</button>
        <button onClick={() => navigate("/manageusers")}>Manage Users</button>
        <button onClick={() => navigate("/viewreports")}>View Reports</button>
      </div>
    </section>
  );
}