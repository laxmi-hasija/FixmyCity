
import "../Css/Manageissues.css";
import { useState,useEffect } from "react";
import axios from "axios";

import {
  Search,
  Eye,
  Trash2,
  AlertCircle,
  Clock,
  CheckCircle,
  MapPin,
  X,
  ClipboardList,
  Image as ImageIcon,
} from "lucide-react";



function ManageIssues() {
  const [issues, setIssues] = useState([]);
const [loading, setLoading] = useState(true);


  const [search, setSearch] = useState("");
  const [filter, setFilter] = useState("All");

  const [selectedIssue, setSelectedIssue] = useState(null);
  const [showImage, setShowImage] = useState(false);
useEffect(() => {

  const fetchIssues = async () => {
    try {
      

      const response = await axios.get(
        "http://localhost:5000/api/issues/manageissues"
      );

      setIssues(response.data.issues);

    } catch (error) {

      console.log("Error fetching issues:", error);

    }
    finally{
      setLoading(false);
    }
  };

  fetchIssues();

}, []);
if(loading){
  return<h2>Loading Issues</h2>
}
  // Update Issue Status
  const updateStatus = async (id, status) => {
    try {
      await axios.patch(`http://localhost:5000/api/issues/${id}/status`, {
        status,
      });

      setIssues((prev) =>
        prev.map((issue) =>
          issue._id === id
            ? { ...issue, status }
            : issue
        )
      );

      setSelectedIssue((prev) =>
        prev?._id === id
          ? { ...prev, status }
          : prev
      );
    } catch (error) {
      console.error("Error updating status:", error);
      alert(error.response?.data?.message || "Failed to update status");
    }
  };

  // Delete Issue
  const deleteIssue = async (id) => {
    if (
      window.confirm(
        "Are you sure you want to delete this issue?"
      )
    ) {
      try {
        await axios.delete(`http://localhost:5000/api/issues/${id}`);

        setIssues((prev) =>
          prev.filter((issue) => issue._id !== id)
        );

        setSelectedIssue(null);
        setShowImage(false);
      } catch (error) {
        console.error("Error deleting issue:", error);
        alert(error.response?.data?.message || "Failed to delete issue");
      }
    }
  };

  // Search and Filter
  const filteredIssues = issues.filter((issue) => {
    const reporterName = issue.reportedBy?.name || issue.reportedBy || "";
    const matchesSearch =
      issue.title?.toLowerCase().includes(search.toLowerCase()) ||
      issue.location?.toLowerCase().includes(search.toLowerCase()) ||
      reporterName.toLowerCase().includes(search.toLowerCase());

    const matchesFilter =
      filter === "All" || issue.status === filter;

    return matchesSearch && matchesFilter;
  });

  // Statistics
  const stats = [
    {
      title: "Total Issues",
      count: issues.length,
      icon: <ClipboardList />,
      color: "blue",
    },
    {
      title: "Pending",
      count: issues.filter(
        (i) => i.status === "Pending"
      ).length,
      icon: <Clock />,
      color: "orange",
    },
    {
      title: "In Progress",
      count: issues.filter(
        (i) => i.status === "In Progress"
      ).length,
      icon: <AlertCircle />,
      color: "purple",
    },
    {
      title: "Resolved",
      count: issues.filter(
        (i) => i.status === "Resolved"
      ).length,
      icon: <CheckCircle />,
      color: "green",
    },
  ];

  // Close Modals
  const closeModal = () => {
    setSelectedIssue(null);
    setShowImage(false);
  };

  return (
    <div className="manage-issues">

      {/* ==============================
          HEADER
      ============================== */}

      <div className="manage-header">
        <div>
          <h1>Manage Issues</h1>
          <p>
            Monitor, review and manage reported civic issues.
          </p>
        </div>
      </div>

      {/* ==============================
          STATISTICS
      ============================== */}

      <div className="issue-stats">

        {stats.map((stat) => (
          <div className="stat-card" key={stat.title}>

            <div>
              <p>{stat.title}</p>
              <h2>{stat.count}</h2>
            </div>

            <div className={`stat-icon ${stat.color}`}>
              {stat.icon}
            </div>

          </div>
        ))}

      </div>

      {/* ==============================
          ISSUES CONTAINER
      ============================== */}

      <div className="issues-container">

        {/* Toolbar */}

        <div className="issues-toolbar">

          <div>
            <h2>All Reported Issues</h2>
            <p>
              View and manage citizen complaints.
            </p>
          </div>

          <div className="issue-controls">

            {/* Search */}

            <div className="search-box">

              <Search size={18} />

              <input
                type="text"
                placeholder="Search issues..."
                value={search}
                onChange={(e) =>
                  setSearch(e.target.value)
                }
              />

            </div>

            {/* Status Filter */}

            <select
              value={filter}
              onChange={(e) =>
                setFilter(e.target.value)
              }
            >
              <option value="All">All Status</option>
              <option value="Pending">Pending</option>
              <option value="Under Review">
                Under Review
              </option>
              <option value="In Progress">
                In Progress
              </option>
              <option value="Resolved">Resolved</option>
            </select>

          </div>

        </div>

        {/* ==============================
            ISSUES TABLE
        ============================== */}

        <div className="table-wrapper">

          <table className="issues-table">

            <thead>
              <tr>
                <th>Issue Details</th>
                <th>Location</th>
                <th>Reported By</th>
                <th>Image</th>
                <th>Date</th>
                <th>Status</th>
                <th>Actions</th>
              </tr>
            </thead>

            <tbody>

              {filteredIssues.map((issue) => (

                <tr key={issue._id}>

                  {/* Issue Details */}

                  <td>
                    <div className="issue-name">

                      <strong>{issue.title}</strong>

                      <span>
                        #{issue._id} · {issue.category}
                      </span>

                    </div>
                  </td>

                  {/* Location */}

                  <td>
                    <div className="location-cell">

                      <MapPin size={15} />

                      {issue.location}

                    </div>
                  </td>

                  {/* Reported By */}

                  <td>{issue.reportedBy?.name || "Citizen"}</td>

                  {/* Uploaded Image */}

                  <td>

                    <button
                      className="issue-image-btn"
                      title="View Uploaded Image"
                      onClick={() => {
                        setSelectedIssue(issue);
                        setShowImage(true);
                      }}
                    >

                      <img
                        src={
                          issue.image?.startsWith("http")
                            ? issue.image
                            : `http://localhost:5000${issue.image}`
                        }
                        alt={issue.title}
                        className="issue-thumbnail"
                      />

                      <Eye size={15} />

                    </button>

                  </td>

                  {/* Date */}

                  <td>{new Date(issue.createdAt).toLocaleDateString("en-GB")}</td>

                  {/* Status */}

                  <td>

                    <select
                      className={`status-select ${issue.status
                        .toLowerCase()
                        .replace(" ", "-")}`}
                      value={issue.status}
                      onChange={(e) =>
                        updateStatus(
                          issue._id,
                          e.target.value
                        )
                      }
                    >

                      <option>Pending</option>
                      <option>Under Review</option>
                      <option>In Progress</option>
                      <option>Resolved</option>

                    </select>

                  </td>

                  {/* Actions */}

                  <td>

                    <div className="action-buttons">

                      <button
                        className="view-btn"
                        title="View Issue"
                        onClick={() => {
                          setSelectedIssue(issue);
                          setShowImage(false);
                        }}
                      >
                        <Eye size={18} />
                      </button>

                      <button
                        className="delete-btn"
                        title="Delete Issue"
                        onClick={() =>
                          deleteIssue(issue._id)
                        }
                      >
                        <Trash2 size={18} />
                      </button>

                    </div>

                  </td>

                </tr>

              ))}

            </tbody>

          </table>

          {/* Empty State */}

          {filteredIssues.length === 0 && (

            <div className="no-issues">

              <ClipboardList size={35} />

              <h3>No issues found</h3>

              <p>
                Try changing your search or filter.
              </p>

            </div>

          )}

        </div>

      </div>

      {/* ==============================
          ISSUE DETAILS MODAL
      ============================== */}

      {selectedIssue && (

        <div
          className="issue-modal-overlay"
          onClick={closeModal}
        >

          <div
            className="issue-modal"
            onClick={(e) =>
              e.stopPropagation()
            }
          >

            {/* Modal Header */}

            <div className="modal-header">

              <div>
                <h2>Issue Details</h2>

                <p>
                  Issue #{selectedIssue.id}
                </p>
              </div>

              <button
                className="close-modal"
                onClick={closeModal}
                aria-label="Close modal"
              >
                <X size={20} />
              </button>

            </div>

            {/* Modal Body */}

            <div className="modal-body">

              <h3>{selectedIssue.title}</h3>

              <span
                className={`issue-badge ${selectedIssue.status
                  .toLowerCase()
                  .replace(" ", "-")}`}
              >
                {selectedIssue.status}
              </span>

              {/* Category */}

              <div className="detail-item">
                <span>Category</span>

                <strong>
                  {selectedIssue.category}
                </strong>
              </div>

              {/* Location */}

              <div className="detail-item">
                <span>Location</span>

                <strong>
                  {selectedIssue.location}
                </strong>
              </div>

              {/* Reported By */}

              <div className="detail-item">
                <span>Reported By</span>

                <strong>
                  {selectedIssue.reportedBy?.name || "Citizen"}
                </strong>
              </div>

              {/* Date */}

              <div className="detail-item">
                <span>Reported Date</span>

                <strong>
                  {new Date(selectedIssue.createdAt).toLocaleDateString("en-GB")}
                </strong>
              </div>

              {/* Description */}

              <div className="description-box">

                <span>Description</span>

                <p>
                  {selectedIssue.description}
                </p>

              </div>

              {/* Uploaded Image */}

              <div className="issue-photo-section">

                <h4>
                  <ImageIcon size={18} />
                  Uploaded Issue Photo
                </h4>

                <img
                  src={
                    selectedIssue.image?.startsWith("http")
                      ? selectedIssue.image
                      : `http://localhost:5000${selectedIssue.image}`
                  }
                  alt="Reported civic issue"
                  className="modal-issue-image"
                />

                <button
                  className="view-full-image"
                  onClick={() =>
                    setShowImage(true)
                  }
                >
                  <Eye size={16} />
                  View Full Image
                </button>

              </div>

            </div>

            {/* Modal Footer */}

            <div className="modal-footer">

              <button onClick={closeModal}>
                Close
              </button>

            </div>

          </div>

        </div>

      )}

      {/* ==============================
          FULL IMAGE PREVIEW
      ============================== */}

      {showImage && selectedIssue && (

        <div
          className="image-preview-overlay"
          onClick={() => setShowImage(false)}
        >

          <button
            className="image-preview-close"
            onClick={() => setShowImage(false)}
            aria-label="Close image preview"
          >
            <X size={24} />
          </button>

          <img
            src={
              selectedIssue.image?.startsWith("http")
                ? selectedIssue.image
                : `http://localhost:5000${selectedIssue.image}`
            }
            alt="Full size reported issue"
            className="full-issue-image"
            onClick={(e) =>
              e.stopPropagation()
            }
          />

        </div>

      )}

    </div>
  );
}

export default ManageIssues;
