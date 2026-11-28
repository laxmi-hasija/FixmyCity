import { useEffect, useState } from "react";
import axios from "axios";

import "../Css/UserDashboard.css";

import UserNav from "../components/UserNav";
import UserWelcomeSection from "../components/UserWelcomeSection";
import UserStats from "../components/UserStats";
import UserReportIssue from "../components/UserReportIssue";
import UserFooter from "../components/UserFooter";
import UserIssues from "../components/UserIssues";
import API_URL from "../utils/api";

function UserDashboard() {
  const [issues, setIssues] = useState([]);
  const [user, setUser] = useState(null);

  const fetchMyIssues = async () => {
    try {
      const token = localStorage.getItem("token");

      const response = await axios.get(
        `${API_URL}/api/issues/my-issues`,
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      setIssues(response.data.issues || []);
    } catch (error) {
      console.log(
        "Unable to fetch issues:",
        error.response?.data || error.message
      );
    }
  };

  useEffect(() => {
    const savedUser = localStorage.getItem("user");

    if (savedUser) {
      setUser(JSON.parse(savedUser));
    }

    fetchMyIssues();
  }, []);

  const handleDeleteIssue = async (id) => {
    if (!window.confirm("Are you sure you want to delete this pending issue?")) {
      return;
    }

    try {
      const token = localStorage.getItem("token");
      await axios.delete(`${API_URL}/api/issues/${id}`, {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });

      setIssues((prev) => prev.filter((issue) => issue._id !== id));
      alert("Issue deleted successfully!");
    } catch (error) {
      console.log(
        "Unable to delete issue:",
        error.response?.data || error.message
      );
      alert(
        error.response?.data?.message || "Failed to delete issue"
      );
    }
  };

  return (
    <section className="userDashboard">
      <UserNav />

      <main className="userDashboardContent">
    <UserWelcomeSection user={user}/>
        <UserStats issues={issues} />

        <UserIssues issues={issues} onDeleteIssue={handleDeleteIssue} />

        <UserReportIssue />
      </main>

      <UserFooter />
    </section>
  );
}

export default UserDashboard;