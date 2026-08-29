import "../Css/UserStats.css";

export default function UserStats({ issues }) {
  const totalIssues = issues.length;

  const pendingIssues = issues.filter(
    (issue) => issue.status === "Pending"
  ).length;

  const resolvedIssues = issues.filter(
    (issue) => issue.status === "Resolved"
  ).length;

  return (
    <section id="userStats">
      <div className="statsContainer">
        <div className="stat">
          <h4>Total Issues</h4>
          <p>{totalIssues}</p>
        </div>

        <div className="stat">
          <h4>Pending</h4>
          <p>{pendingIssues}</p>
        </div>

        <div className="stat">
          <h4>Resolved</h4>
          <p>{resolvedIssues}</p>
        </div>
      </div>
    </section>
  );
}