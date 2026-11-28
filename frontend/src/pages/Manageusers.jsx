
import React, { useState, useEffect } from "react";
import axios from "axios";
import "../Css/Manageusers.css";
import API_URL from "../utils/api";

const ManageUsers = () => {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState("");
  const [roleFilter, setRoleFilter] = useState("All");
  const [statusFilter, setStatusFilter] = useState("All");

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

  const toggleStatus = async (id) => {
    try {
      const response = await axios.patch(
        `${API_URL}/api/users/${id}/status`
      );
      const updatedUser = response.data.user;

      setUsers((prev) =>
        prev.map((user) =>
          user._id === id
            ? {
                ...user,
                status: updatedUser.status,
              }
            : user
        )
      );
    } catch (error) {
      console.error("Error updating user status:", error);
      alert(error.response?.data?.message || "Failed to update status");
    }
  };

  const deleteUser = async (id) => {
    if (window.confirm("Are you sure you want to delete this user?")) {
      try {
        await axios.delete(`${API_URL}/api/users/${id}`);
        setUsers((prev) => prev.filter((user) => user._id !== id));
      } catch (error) {
        console.error("Error deleting user:", error);
        alert(error.response?.data?.message || "Failed to delete user");
      }
    }
  };

  const filteredUsers = users.filter((user) => {
    const matchesSearch =
      user.name?.toLowerCase().includes(search.toLowerCase()) ||
      user.email?.toLowerCase().includes(search.toLowerCase());

    const matchesRole =
      roleFilter === "All" ||
      user.role?.toLowerCase() === roleFilter.toLowerCase();

    const isBlocked = (user.status || "").toLowerCase() === "blocked";
    const userStatusText = isBlocked ? "Blocked" : "Active";

    const matchesStatus =
      statusFilter === "All" ||
      userStatusText.toLowerCase() === statusFilter.toLowerCase();

    return matchesSearch && matchesRole && matchesStatus;
  });

  const totalUsers = users.length;
  const activeUsers = users.filter(
    (user) => (user.status || "Active").toLowerCase() !== "blocked"
  ).length;
  const blockedUsers = users.filter(
    (user) => (user.status || "").toLowerCase() === "blocked"
  ).length;
  const admins = users.filter(
    (user) => user.role?.toLowerCase() === "admin"
  ).length;

  return (
    <div className="manage-users">

      {/* Header */}
      <div className="users-header">
        <h1>Manage Users</h1>
        <p>
          Manage and monitor all registered FixMyCity users.
        </p>
      </div>

      {/* Statistics */}
      <div className="users-stats">

        <div className="user-stat-card">
          <h3>Total Users</h3>
          <h2>{totalUsers}</h2>
        </div>

        <div className="user-stat-card">
          <h3>Active Users</h3>
          <h2>{activeUsers}</h2>
        </div>

        <div className="user-stat-card">
          <h3>Blocked Users</h3>
          <h2>{blockedUsers}</h2>
        </div>

        <div className="user-stat-card">
          <h3>Admins</h3>
          <h2>{admins}</h2>
        </div>

      </div>

      {/* Users Section */}
      <div className="users-section">

        <div className="users-title">
          <h2>All Users</h2>
          <span>{filteredUsers.length} users found</span>
        </div>

        {/* Search and Filters */}
        <div className="users-controls">

          <input
            type="text"
            placeholder="Search by name or email..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />

          <select
            value={roleFilter}
            onChange={(e) => setRoleFilter(e.target.value)}
          >
            <option value="All">All Roles</option>
            <option value="Admin">Admin</option>
            <option value="Citizen">Citizen</option>
          </select>

          <select
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value)}
          >
            <option value="All">All Status</option>
            <option value="Active">Active</option>
            <option value="Blocked">Blocked</option>
          </select>

        </div>

        {/* Users Table */}
        <div className="users-table-container">
          <table className="users-table">

            <thead>
              <tr>
                <th>User</th>
                <th>Email</th>
                <th>Role</th>
                <th>Status</th>
                <th>Joined Date</th>
                <th>Actions</th>
              </tr>
            </thead>

            <tbody>
              {loading ? (
                <tr>
                  <td colSpan="6" className="no-users">
                    Loading users...
                  </td>
                </tr>
              ) : filteredUsers.length > 0 ? (
                filteredUsers.map((user) => {
                  const isBlocked =
                    (user.status || "").toLowerCase() === "blocked";

                  return (
                    <tr key={user._id}>

                      <td>
                        <div className="user-name">
                          <div className="user-avatar">
                            {user.name?.charAt(0) || "U"}
                          </div>
                          <span>{user.name}</span>
                        </div>
                      </td>

                      <td>{user.email}</td>

                      <td>
                        <span className={`role-badge ${user.role?.toLowerCase()}`}>
                          {user.role
                            ? user.role.charAt(0).toUpperCase() + user.role.slice(1)
                            : "Citizen"}
                        </span>
                      </td>

                      <td>
                        <span
                          className={`user-status ${isBlocked ? "blocked" : "active"}`}
                        >
                          {isBlocked ? "Blocked" : "Active"}
                        </span>
                      </td>

                      <td>
                        {user.createdAt
                          ? new Date(user.createdAt).toLocaleDateString("en-GB")
                          : "N/A"}
                      </td>

                      <td>
                        <div className="user-actions">

                          <button
                            className="block-btn"
                            onClick={() => toggleStatus(user._id)}
                          >
                            {isBlocked ? "Unblock" : "Block"}
                          </button>

                          <button
                            className="delete-btn"
                            onClick={() => deleteUser(user._id)}
                          >
                            Delete
                          </button>

                        </div>
                      </td>

                    </tr>
                  );
                })
              ) : (
                <tr>
                  <td colSpan="6" className="no-users">
                    No users found.
                  </td>
                </tr>
              )}
            </tbody>

          </table>
        </div>

      </div>

    </div>
  );
};

export default ManageUsers;
