import { useEffect, useState } from "react";
import axios from "axios";

import UserNav from "../components/UserNav";
import UserWelcomeSection from "../components/UserWelcomeSection";
import UserStats from "../components/UserStats";
import UserReportIssue from "../components/UserReportIssue";
import UserFooter from "../components/UserFooter";
import UserIssues from "../components/UserIssues";

function UserDashboard() {
  const [issues, setIssues] = useState([]);
  const [user, setUser] = useState(null);

  const fetchMyIssues = async () => {
    try {
      const token = localStorage.getItem("token");

      const response = await axios.get(
        "http://localhost:5000/api/issues/my-issues",
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      setIssues(response.data.issues);
    } catch (error) {
      console.log(
        "Unable to fetch issues:",
        error.response?.data || error.message
      );
    }
  };

  useEffect(() => {
    const savedUser = JSON.parse(localStorage.getItem("user"));
    setUser(savedUser);

    fetchMyIssues();
  }, []);

  return (
    <section className="userDashboard">
      <UserNav />

      <UserWelcomeSection user={user} />

      <UserStats issues={issues} />

      <UserIssues issues={issues} />

      <UserReportIssue />

      <UserFooter />
    </section>
  );
}

export default UserDashboard;