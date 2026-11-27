import { useState, useEffect } from "react";
import axios from "axios";
import Navbar from "../components/Navbar";
import Hero from "../components/Hero";
import Issue from "../components/Issues";
import Howitworks from "../components/Howitworks";
import About from "../components/About";
import Footer from "../components/Footer";
import "../Css/Home.css";

export default function App() {
  const [stats, setStats] = useState({
    totalIssues: 0,
    resolvedIssues: 0,
    activeIssues: 0,
    resolutionRate: 0,
  });

  useEffect(() => {
    const fetchStats = async () => {
      try {
        const response = await axios.get(
          "http://localhost:5000/api/issues/stats"
        );
        if (response.data.success) {
          setStats(response.data.stats);
        }
      } catch (error) {
        console.log("Failed to fetch stats:", error.message);
      }
    };
    fetchStats();
  }, []);

  return (
    <main className="homePage">
      <Navbar />
      <Hero stats={stats} />
      <Issue />
      <Howitworks />
      <About stats={stats} />
      <Footer />
    </main>
  );
}