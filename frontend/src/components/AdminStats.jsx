import "../Css/AdminStats.css";

export default function AdminStats({ issues = [] }) {
  const totalIssues = issues.length;

  const pendingIssues = issues.filter(
    (issue) => issue.status === "Pending"
  ).length;

  const inProgressIssues = issues.filter(
    (issue) => issue.status === "In Progress"
  ).length;

  const resolvedIssues = issues.filter(
    (issue) => issue.status === "Resolved"
  ).length;

  return (
    <section className="adminStats">
      <div className="adminStatCard">
        <h4>Total Issues</h4>
        <p>{totalIssues}</p>
      </div>

      <div className="adminStatCard">
        <h4>Pending</h4>
        <p>{pendingIssues}</p>
      </div>

      <div className="adminStatCard">
        <h4>In Progress</h4>
        <p>{inProgressIssues}</p>
      </div>

      <div className="adminStatCard">
        <h4>Resolved</h4>
        <p>{resolvedIssues}</p>
      </div>
    </section>
  );
}