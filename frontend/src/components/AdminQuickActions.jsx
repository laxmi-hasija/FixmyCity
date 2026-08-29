import "../Css/AdminQuickActions.css";

export default function AdminQuickActions() {
  return (
    <section className="adminQuickActions">
      <h2>Quick Actions</h2>

      <div className="quickActionCards">
        <button>Manage Issues</button>
        <button>Manage Users</button>
        <button>View Reports</button>
      </div>
    </section>
  );
}