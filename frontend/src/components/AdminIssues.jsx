import "../Css/AdminIssues.css";

export default function AdminIssues({ issues = [] }) {
  
  return (
    
    <section className="adminIssues" id="issues">
      <div className="adminIssuesHeader">
        <h2>Recent Issues</h2>
        <button>View All</button>
      </div>

      <div className="adminIssuesGrid">
        {issues.length === 0 ? (
          <p>No issues found.</p>
        ) : (
          issues.map((adminIssue) => (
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

              <button>View Details</button>
            </div>
          ))
        )}
      </div>
    </section>
  );
}