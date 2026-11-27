import "../Css/AdminIssues.css";
import { useNavigate } from "react-router-dom";

export default function AdminIssues({ issues = [] }) {
  const navigate = useNavigate();
  const recentIssues = issues.slice(0, 3);
  
  return (
    
    <section className="adminIssues" id="issues">
      <div className="adminIssuesHeader">
        <h2>Recent Issues</h2>
        <button onClick={() => navigate("/manageissues")}>View All</button>
      </div>

      <div className="adminIssuesGrid">
        {recentIssues.length === 0 ? (
          <p>No issues found.</p>
        ) : (
          recentIssues.map((adminIssue) => (
            <div
              className="adminIssueCard"
              key={adminIssue._id}
            >
              <span
                className={`status ${
                  adminIssue.status === "Pending"
                    ? "pending"
                    : adminIssue.status === "In Progress"
                    ? "progress"
                    : "resolved"
                }`}
              >
                {adminIssue.status}
              </span>

              <h3>{adminIssue.title}</h3>

              <p>{adminIssue.location}</p>

              <small>
                Reported:{" "}
                {new Date(
                  adminIssue.createdAt
                ).toLocaleDateString()}
              </small>

              <button onClick={() => navigate(`/issue/${adminIssue._id}`)}>
                View Details
              </button>
            </div>
          ))
        )}
      </div>
    </section>
  );
}