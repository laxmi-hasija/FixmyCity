import "../Css/AdminUsers.css";

export default function AdminUsers() {
  return (
    <section className="adminUsers" id="users">
      <div className="adminUsersHeader">
        <h2>Recent Users</h2>

        <button>View All</button>
      </div>

      <div className="adminUsersTable">
        <div className="adminUserRow adminUserHeading">
          <span>Name</span>
          <span>Email</span>
          <span>Issues</span>
          <span>Status</span>
        </div>

        <div className="adminUserRow">
          <span>Ridhi Hasija</span>
          <span>ridhi@gmail.com</span>
          <span>4</span>
          <span className="activeUser">Active</span>
        </div>

        <div className="adminUserRow">
          <span>Aman Kumar</span>
          <span>aman@gmail.com</span>
          <span>2</span>
          <span className="activeUser">Active</span>
        </div>

        <div className="adminUserRow">
          <span>Neha Sharma</span>
          <span>neha@gmail.com</span>
          <span>1</span>
          <span className="inactiveUser">Inactive</span>
        </div>
      </div>
    </section>
  );
}