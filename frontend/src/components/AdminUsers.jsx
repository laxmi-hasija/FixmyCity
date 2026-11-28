import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";
import "../Css/AdminUsers.css";
import API_URL from "../utils/api";

export default function AdminUsers() {
  const navigate = useNavigate();
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchUsers = async () => {
      try {
        const response = await axios.get(`${API_URL}/api/users`);
        setUsers(response.data.users || []);
      } catch (error) {
        console.error("Error fetching users:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchUsers();
  }, []);

  const recentUsers = users.slice(0, 5);

  return (
    <section className="adminUsers" id="users">
      <div className="adminUsersHeader">
        <h2>Recent Users</h2>

        <button onClick={() => navigate("/manageusers")}>View All</button>
      </div>

      <div className="adminUsersTable">
        <div className="adminUserRow adminUserHeading">
          <span>Name</span>
          <span>Email</span>
          <span>Issues</span>
          <span>Status</span>
        </div>

        {loading ? (
          <div className="adminUserRow">
            <span style={{ gridColumn: "1 / -1", textAlign: "center" }}>
              Loading users...
            </span>
          </div>
        ) : recentUsers.length === 0 ? (
          <div className="adminUserRow">
            <span style={{ gridColumn: "1 / -1", textAlign: "center" }}>
              No users found.
            </span>
          </div>
        ) : (
          recentUsers.map((user) => (
            <div className="adminUserRow" key={user._id}>
              <span>{user.name}</span>
              <span>{user.email}</span>
              <span>{user.issuesCount || 0}</span>
              <span
                className={
                  user.status === "Active" ? "activeUser" : "inactiveUser"
                }
              >
                {user.status || "Active"}
              </span>
            </div>
          ))
        )}
      </div>
    </section>
  );
}