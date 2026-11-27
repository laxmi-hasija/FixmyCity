import React, { useState, useEffect, useMemo } from "react";
import axios from "axios";

import {
  PieChart,
  Pie,
  Cell,
  Tooltip,
  Legend,
  ResponsiveContainer,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
} from "recharts";

import {
  FileText,
  CheckCircle,
  Clock,
  AlertCircle,
  Download,
  TrendingUp,
} from "lucide-react";

import "../Css/Viewreports.css";

// Lime green shades
const LIME_COLORS = [
  "#719C0F",
  "#8BB51D",
  "#A3C644",
  "#C5DB83",
  "#DCEBB8",
  "#EAF3D3",
];

const categoryLabels = {
  road: "Road & Potholes",
  garbage: "Garbage",
  streetlight: "Street Light",
  water: "Water Supply",
  drainage: "Drainage",
  other: "Other",
};

// ===============================
// MAIN COMPONENT
// ===============================

const ViewReports = () => {
  const [reports, setReports] = useState([]);
  const [loading, setLoading] = useState(true);

  const [statusFilter, setStatusFilter] = useState("All");
  const [categoryFilter, setCategoryFilter] = useState("All");

  useEffect(() => {
    const fetchReports = async () => {
      try {
        const response = await axios.get("http://localhost:5000/api/issues");
        setReports(response.data.issues || []);
      } catch (error) {
        console.error("Error fetching reports:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchReports();
  }, []);

  // Category counts for Pie Chart
  const issueData = useMemo(() => {
    if (reports.length === 0) return [];
    const counts = {};
    reports.forEach((r) => {
      const catKey = r.category?.toLowerCase() || "other";
      const catName = categoryLabels[catKey] || r.category || "Other";
      counts[catName] = (counts[catName] || 0) + 1;
    });

    return Object.entries(counts).map(([name, value]) => ({
      name,
      value,
    }));
  }, [reports]);

  // Location data for Bar Chart (Top 5 locations)
  const locationData = useMemo(() => {
    if (reports.length === 0) return [];
    const counts = {};
    reports.forEach((r) => {
      const loc = r.location?.trim() || "Unknown";
      counts[loc] = (counts[loc] || 0) + 1;
    });

    return Object.entries(counts)
      .map(([location, count]) => ({ location, reports: count }))
      .sort((a, b) => b.reports - a.reports)
      .slice(0, 5);
  }, [reports]);

  // Monthly data from createdAt
  const monthlyData = useMemo(() => {
    const monthNames = [
      "Jan",
      "Feb",
      "Mar",
      "Apr",
      "May",
      "Jun",
      "Jul",
      "Aug",
      "Sep",
      "Oct",
      "Nov",
      "Dec",
    ];

    const currentMonth = new Date().getMonth();
    // Last 6 months
    const last6 = [];
    for (let i = 5; i >= 0; i--) {
      const mIdx = (currentMonth - i + 12) % 12;
      last6.push({ month: monthNames[mIdx], monthIndex: mIdx, reports: 0 });
    }

    reports.forEach((r) => {
      if (r.createdAt) {
        const d = new Date(r.createdAt);
        const m = d.getMonth();
        const found = last6.find((item) => item.monthIndex === m);
        if (found) {
          found.reports += 1;
        }
      }
    });

    return last6.map(({ month, reports }) => ({ month, reports }));
  }, [reports]);

  // Dynamic Metrics
  const totalReports = reports.length;
  const resolvedReports = reports.filter((r) => r.status === "Resolved").length;
  const pendingReports = reports.filter((r) => r.status === "Pending").length;
  const inProgressReports = reports.filter(
    (r) => r.status === "In Progress" || r.status === "Under Review"
  ).length;

  const resolutionRate =
    totalReports > 0 ? Math.round((resolvedReports / totalReports) * 100) : 0;

  // ===============================
  // FILTER REPORTS
  // ===============================

  const filteredReports = reports.filter((report) => {
    const statusMatch =
      statusFilter === "All" || report.status === statusFilter;

    const catKey = report.category?.toLowerCase();
    const categoryMatch =
      categoryFilter === "All" ||
      catKey === categoryFilter.toLowerCase() ||
      report.category === categoryFilter;

    return statusMatch && categoryMatch;
  });

  // ===============================
  // EXPORT CSV
  // ===============================

  const exportReports = () => {
    const headers = [
      "Report ID",
      "Title",
      "Location",
      "Category",
      "Status",
      "Date",
    ];

    const rows = filteredReports.map((report) => [
      report._id,
      `"${(report.title || "").replace(/"/g, '""')}"`,
      `"${(report.location || "").replace(/"/g, '""')}"`,
      report.category,
      report.status,
      report.createdAt
        ? new Date(report.createdAt).toLocaleDateString("en-GB")
        : "N/A",
    ]);

    const csvContent = [
      headers.join(","),
      ...rows.map((row) => row.join(",")),
    ].join("\n");

    const blob = new Blob([csvContent], {
      type: "text/csv;charset=utf-8;",
    });

    const link = document.createElement("a");

    link.href = URL.createObjectURL(blob);
    link.download = "FixMyCity_Reports.csv";

    link.click();

    URL.revokeObjectURL(link.href);
  };

  // ===============================
  // COMPONENT UI
  // ===============================

  return (
    <div className="reports-page">

      {/* HEADER */}

      <div className="reports-heading">

        <div>
          <h1>View Reports</h1>

          <p>
            Monitor city complaints, reports and performance analytics.
          </p>
        </div>

        <button
          className="export-button"
          onClick={exportReports}
        >
          <Download size={18} />
          Export Reports
        </button>

      </div>


      {/* FILTERS */}

      <div className="report-filters">

        <select
          value={statusFilter}
          onChange={(e) => setStatusFilter(e.target.value)}
        >
          <option value="All">All Status</option>
          <option value="Pending">Pending</option>
          <option value="Under Review">Under Review</option>
          <option value="In Progress">In Progress</option>
          <option value="Resolved">Resolved</option>
        </select>

        <select
          value={categoryFilter}
          onChange={(e) => setCategoryFilter(e.target.value)}
        >
          <option value="All">All Categories</option>
          <option value="road">Road & Potholes</option>
          <option value="garbage">Garbage</option>
          <option value="streetlight">Street Light</option>
          <option value="water">Water Supply</option>
          <option value="drainage">Drainage</option>
          <option value="other">Other</option>
        </select>

      </div>


      {/* STATISTICS CARDS */}

      <div className="report-stats">

        <div className="stat-card">

          <div className="stat-top">
            Total Reports
            <FileText />
          </div>

          <h2>{totalReports}</h2>

          <p>
            <TrendingUp size={15} />
            Real-time citizen reports
          </p>

        </div>


        <div className="stat-card">

          <div className="stat-top">
            Resolved Reports
            <CheckCircle />
          </div>

          <h2>{resolvedReports}</h2>

          <p>
            <TrendingUp size={15} />
            {resolutionRate}% resolved
          </p>

        </div>


        <div className="stat-card">

          <div className="stat-top">
            Pending Reports
            <Clock />
          </div>

          <h2>{pendingReports}</h2>

          <p>
            Requires attention
          </p>

        </div>


        <div className="stat-card">

          <div className="stat-top">
            In Progress
            <AlertCircle />
          </div>

          <h2>{inProgressReports}</h2>

          <p>
            Currently being addressed
          </p>

        </div>

      </div>


      {/* CHARTS */}

      <div className="report-charts">

        {/* MONTHLY REPORTS */}

        <div className="report-box">

          <h3>Monthly Reports</h3>

          <p>Reports received over the last six months</p>

          <ResponsiveContainer width="100%" height={280}>

            <BarChart data={monthlyData}>

              <CartesianGrid
                strokeDasharray="3 3"
                vertical={false}
                stroke="#E2E1DC"
              />

              <XAxis
                dataKey="month"
                axisLine={false}
                tickLine={false}
              />

              <YAxis
                axisLine={false}
                tickLine={false}
              />

              <Tooltip />

              <Bar
                dataKey="reports"
                fill="#8BB51D"
                radius={[7, 7, 0, 0]}
                barSize={35}
              />

            </BarChart>

          </ResponsiveContainer>

        </div>


        {/* PIE CHART */}

        <div className="report-box">

          <h3>Issue Distribution</h3>

          <p>Breakdown of reported issue categories</p>

          <ResponsiveContainer width="100%" height={280}>

            <PieChart>

              <Pie
                data={issueData}
                dataKey="value"
                nameKey="name"
                cx="50%"
                cy="50%"
                outerRadius={95}
                innerRadius={48}
                paddingAngle={3}
              >

                {issueData.map((entry, index) => (

                  <Cell
                    key={`cell-${index}`}
                    fill={LIME_COLORS[index % LIME_COLORS.length]}
                    stroke="#FFFFFF"
                    strokeWidth={2}
                  />

                ))}

              </Pie>

              <Tooltip />

              <Legend
                verticalAlign="bottom"
                height={35}
              />

            </PieChart>

          </ResponsiveContainer>

        </div>

      </div>


      {/* PERFORMANCE SECTION */}

      <div className="performance-section">

        <h2>Performance Overview</h2>

        <div className="performance-grid">


          <div className="performance-card">

            <span>Resolution Rate</span>

            <h2>{resolutionRate}%</h2>

            <p>Percentage of successfully resolved issues</p>

            <div className="performance-bar">

              <div style={{ width: `${resolutionRate}%` }}></div>

            </div>

          </div>


          <div className="performance-card">

            <span>Average Resolution Time</span>

            <h2>3.2 Days</h2>

            <p>Average time taken to resolve complaints</p>

            <div className="performance-bar">

              <div style={{ width: "70%" }}></div>

            </div>

          </div>


          <div className="performance-card">

            <span>Citizen Satisfaction</span>

            <h2>92%</h2>

            <p>Overall citizen satisfaction score</p>

            <div className="performance-bar">

              <div style={{ width: "92%" }}></div>

            </div>

          </div>

        </div>

      </div>


      {/* LOCATION ANALYTICS */}

      <div className="report-box location-box">

        <h3>Location-wise Reports</h3>

        <p>Number of complaints reported in different sectors</p>

        <ResponsiveContainer width="100%" height={280}>

          <BarChart data={locationData}>

            <CartesianGrid
              strokeDasharray="3 3"
              vertical={false}
              stroke="#E2E1DC"
            />

            <XAxis
              dataKey="location"
              axisLine={false}
              tickLine={false}
            />

            <YAxis
              axisLine={false}
              tickLine={false}
            />

            <Tooltip />

            <Bar
              dataKey="reports"
              fill="#8BB51D"
              radius={[7, 7, 0, 0]}
              barSize={40}
            />

          </BarChart>

        </ResponsiveContainer>

      </div>


      {/* RECENT REPORTS */}

      <div className="recent-reports">

        <div className="recent-heading">

          <div>

            <h2>Recent Reports</h2>

            <p>
              Latest complaints submitted by citizens
            </p>

          </div>

          <button onClick={exportReports}>
            <Download size={15} />
            Export CSV
          </button>

        </div>


        {/* TABLE */}

        <div className="table-wrapper">

          <table>

            <thead>

              <tr>
                <th>Report ID</th>
                <th>Issue</th>
                <th>Location</th>
                <th>Date</th>
                <th>Status</th>
              </tr>

            </thead>


            <tbody>

              {loading ? (
                <tr>
                  <td colSpan="5" style={{ textAlign: "center", padding: "20px" }}>
                    Loading reports...
                  </td>
                </tr>
              ) : filteredReports.length > 0 ? (

                filteredReports.map((report) => (

                  <tr key={report._id}>

                    <td>#{report._id.slice(-6).toUpperCase()}</td>

                    <td>{report.title}</td>

                    <td>{report.location}</td>

                    <td>
                      {report.createdAt
                        ? new Date(report.createdAt).toLocaleDateString("en-GB")
                        : "N/A"}
                    </td>

                    <td>

                      <span
                        className={`report-status ${
                          report.status
                            ?.toLowerCase()
                            .replace(" ", "-")
                        }`}
                      >
                        {report.status}
                      </span>

                    </td>

                  </tr>

                ))

              ) : (

                <tr>
                  <td colSpan="5" style={{ textAlign: "center" }}>
                    No reports found.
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

export default ViewReports;