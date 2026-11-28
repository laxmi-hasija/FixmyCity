import { useEffect, useState } from "react";
import axios from "axios";

import AdminIssues from "../components/AdminIssues";
import AdminNav from "../components/AdminNav";
import AdminStats from "../components/AdminStats";
import AdminWelcome from "../components/AdminWelcome";
import AdminUsers from "../components/AdminUsers";
import AdminFooter from "../components/AdminFooter";
import AdminQuickActions from "../components/AdminQuickActions";
import API_URL from "../utils/api";

function AdminDashboard() {
  const [adminIssues, setAdminIssues] = useState([]);

  const fetchAllIssues = async () => {
    try {
      const response = await axios.get(
        `${API_URL}/api/issues`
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