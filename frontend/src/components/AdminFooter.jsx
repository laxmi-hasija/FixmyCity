import "../Css/AdminFooter.css";

export default function AdminFooter() {
  return (
    <footer className="adminFooter">
      <div className="adminFooterContent">
        <h2>FixMyCity</h2>

        <p>
          Manage city issues and help build a cleaner and better community.
        </p>
      </div>

      <p className="copyright">
        © 2026 FixMyCity Admin Panel
      </p>
    </footer>
  );
}