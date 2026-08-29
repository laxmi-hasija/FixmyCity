import { useEffect, useState } from "react";
import axios from "axios";

import AdminIssues from "../components/AdminIssues";
import AdminNav from "../components/AdminNav";
import AdminStats from "../components/AdminStats";
import AdminWelcome from "../components/AdminWelcome";
import AdminUsers from "../components/AdminUsers";
import AdminFooter from "../components/AdminFooter";
import AdminQuickActions from "../components/AdminQuickActions";

function AdminDashboard() {
  const [adminIssues, setAdminIssues] = useState([]);

  const fetchAllIssues = async () => {
    try {
      const response = await axios.get(
        "http://localhost:5000/api/issues"
      );

      console.log(response.data);

      setAdminIssues(response.data.issues || []);
    } catch (error) {
      console.log(
        error.response?.data || error.message
      );
    }
  };

  useEffect(() => {
    fetchAllIssues();
  }, []);

  return (
    <div className="AdminDashboard">
      <AdminNav />
      <AdminWelcome />
      <AdminStats issues={adminIssues} />
      <AdminQuickActions />

      <AdminIssues issues={adminIssues} />

      <AdminUsers />
      <AdminFooter />
    </div>
  );
}

export default AdminDashboard;