import { useEffect, useState } from "react";
import axios from "axios";
import "../Css/ViewAllIssue.css";

const ViewAllIssues = () => {
  const [issues, setIssues] = useState([]);

  const [searchTerm, setSearchTerm] = useState("");
  const [selectedStatus, setSelectedStatus] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("");
  const [sortBy, setSortBy] = useState("");

  const [loading, setLoading] = useState(true);

  const getAllIssues = async () => {
    try {
      const response = await axios.get(
        "http://localhost:5000/api/issues"
      );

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
    getAllIssues();
  }, []);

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
      <div className="headerSection">
        <h1>All Issues</h1>

        <h3>
          Browse and track reported city issues
        </h3>
      </div>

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
                    src={`http://localhost:5000${issue.image}`}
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

                <button className="viewIssueBtn">
                  View Issue →
                </button>
              </div>
            ))
          )}
        </div>
      )}
    </section>
  );
};

export default ViewAllIssues;