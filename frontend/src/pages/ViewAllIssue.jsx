import { useEffect, useState } from "react";
import { useNavigate, useSearchParams } from "react-router-dom";
import { ArrowLeft } from "lucide-react";
import axios from "axios";
import { getAuthState } from "../utils/auth";
import "../Css/ViewAllIssue.css";
import API_URL, { getImageUrl } from "../utils/api";

const ViewAllIssues = () => {
  const navigate = useNavigate();
  const [searchParams, setSearchParams] = useSearchParams();
  const { token, isAuthenticated, isAdmin } = getAuthState();

  const backTarget = !isAuthenticated
    ? "/"
    : isAdmin
    ? "/adminDashboard"
    : "/userDashboard";
  const backLabel = isAuthenticated ? "Back to Dashboard" : "Back to Home";

  const isMyFilter = searchParams.get("filter") === "my";
  const [activeTab, setActiveTab] = useState(isMyFilter ? "my" : "all");

  const [issues, setIssues] = useState([]);

  const [searchTerm, setSearchTerm] = useState("");
  const [selectedStatus, setSelectedStatus] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("");
  const [sortBy, setSortBy] = useState("");

  const [loading, setLoading] = useState(true);

  const fetchIssues = async (tab) => {
    try {
      setLoading(true);
      let url = `${API_URL}/api/issues`;
      let headers = {};

      if (tab === "my" && token) {
        url = `${API_URL}/api/issues/my-issues`;
        headers = { Authorization: `Bearer ${token}` };
      }

      const response = await axios.get(url, { headers });
      setIssues(response.data.issues || []);
    } catch (error) {
      console.log(
        "Unable to fetch issues:",
        error.response?.data || error.message
      );
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    const tabToLoad = searchParams.get("filter") === "my" ? "my" : "all";
    setActiveTab(tabToLoad);
    fetchIssues(tabToLoad);
  }, [searchParams]);

  const handleTabChange = (tab) => {
    setActiveTab(tab);
    if (tab === "my") {
      setSearchParams({ filter: "my" });
    } else {
      setSearchParams({});
    }
  };

  const handleDeleteMyIssue = async (id) => {
    if (!window.confirm("Are you sure you want to delete this pending issue?")) {
      return;
    }

    try {
      await axios.delete(`${API_URL}/api/issues/${id}`, {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });

      setIssues((prev) => prev.filter((i) => i._id !== id));
      alert("Issue deleted successfully!");
    } catch (error) {
      console.log(
        "Unable to delete issue:",
        error.response?.data || error.message
      );
      alert(error.response?.data?.message || "Failed to delete issue");
    }
  };

  const filteredIssues = issues
    .filter((issue) => {
      const searchValue = searchTerm.toLowerCase();

      return (
        issue.title?.toLowerCase().includes(searchValue) ||
        issue.location?.toLowerCase().includes(searchValue) ||
        issue.category?.toLowerCase().includes(searchValue)
      );
    })
    .filter((issue) => {
      if (selectedStatus === "") {
        return true;
      }

      return (
        issue.status?.toLowerCase() ===
        selectedStatus.toLowerCase()
      );
    })
    .filter((issue) => {
      if (selectedCategory === "") {
        return true;
      }

      return (
        issue.category?.toLowerCase() ===
        selectedCategory.toLowerCase()
      );
    })
    .sort((firstIssue, secondIssue) => {
      if (sortBy === "newest") {
        return (
          new Date(secondIssue.createdAt) -
          new Date(firstIssue.createdAt)
        );
      }

      if (sortBy === "oldest") {
        return (
          new Date(firstIssue.createdAt) -
          new Date(secondIssue.createdAt)
        );
      }

      if (sortBy === "a-z") {
        return firstIssue.title.localeCompare(
          secondIssue.title
        );
      }

      if (sortBy === "z-a") {
        return secondIssue.title.localeCompare(
          firstIssue.title
        );
      }

      return 0;
    });

  return (
    <section className="viewAllIssuesPage">
      <div className="topBar">
        <button
          type="button"
          className="backBtn"
          onClick={() => navigate(backTarget)}
        >
          <ArrowLeft />
          <span>{backLabel}</span>
        </button>
      </div>

      <div className="headerSection">
        <h1>{activeTab === "my" ? "My Reported Issues" : "All Issues"}</h1>

        <h3>
          {activeTab === "my"
            ? "Browse and track all issues reported by you"
            : "Browse and track reported city issues"}
        </h3>
      </div>

      {token && (
        <div className="issueTabs">
          <button
            type="button"
            className={`issueTabBtn ${activeTab === "my" ? "active" : ""}`}
            onClick={() => handleTabChange("my")}
          >
            My Issues
          </button>
          <button
            type="button"
            className={`issueTabBtn ${activeTab === "all" ? "active" : ""}`}
            onClick={() => handleTabChange("all")}
          >
            All City Issues
          </button>
        </div>
      )}

      <div className="filterSection">
        <input
          type="text"
          placeholder="Search issues"
          value={searchTerm}
          onChange={(e) =>
            setSearchTerm(e.target.value)
          }
        />

        <select
          value={selectedStatus}
          onChange={(e) =>
            setSelectedStatus(e.target.value)
          }
        >
          <option value="">All Status</option>

          <option value="pending">
            Pending
          </option>

          <option value="in progress">
            In Progress
          </option>

          <option value="resolved">
            Resolved
          </option>
        </select>

        <select
          value={selectedCategory}
          onChange={(e) =>
            setSelectedCategory(e.target.value)
          }
        >
          <option value="">All Categories</option>

          <option value="road">
            Roads
          </option>

          <option value="streetlight">
            Street Light
          </option>

          <option value="garbage">
            Garbage
          </option>

          <option value="water">
            Water
          </option>

          <option value="drainage">
            Drainage
          </option>

          <option value="other">
            Other
          </option>
        </select>

        <select
          value={sortBy}
          onChange={(e) =>
            setSortBy(e.target.value)
          }
        >
          <option value="">Sort By</option>

          <option value="newest">
            Newest First
          </option>

          <option value="oldest">
            Oldest First
          </option>

          <option value="a-z">
            Title: A-Z
          </option>

          <option value="z-a">
            Title: Z-A
          </option>
        </select>
      </div>

      <div className="issuesResult">
        <p>
          {filteredIssues.length} issue(s) found
        </p>
      </div>

      {loading ? (
        <p className="loadingMessage">
          Loading issues...
        </p>
      ) : (
        <div className="issueGrid">
          {filteredIssues.length === 0 ? (
            <p className="noIssuesMessage">
              No matching issues found.
            </p>
          ) : (
            filteredIssues.map((issue) => (
              <div
                className="issueCard"
                key={issue._id}
              >
                <span
                  className={`issueStatus ${
                    issue.status
                      ?.toLowerCase()
                      .replaceAll(" ", "-")
                  }`}
                >
                  {issue.status}
                </span>

                {issue.image && (
                  <img
                    className="issueImage"
                    src={getImageUrl(issue.image)}
                    alt={issue.title}
                  />
                )}

                <h3>{issue.title}</h3>

                <p>
                  Category: {issue.category}
                </p>

                <p>
                  Location: {issue.location}
                </p>

                <div className="issueCardBottom">
                  <span>
                    Reported:{" "}
                    {new Date(
                      issue.createdAt
                    ).toLocaleDateString()}
                  </span>
                </div>

                <div className="issueCardActions">
                  <button
                    className="viewIssueBtn"
                    onClick={() => navigate(`/issue/${issue._id}`)}
                  >
                    View Issue →
                  </button>

                  {activeTab === "my" && issue.status === "Pending" && (
                    <button
                      type="button"
                      className="deleteIssueCardBtn"
                      onClick={() => handleDeleteMyIssue(issue._id)}
                    >
                      Delete
                    </button>
                  )}
                </div>
              </div>
            ))
          )}
        </div>
      )}
    </section>
  );
};

export default ViewAllIssues;