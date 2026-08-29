import "../Css/UserIssues.css";
import garbage from "../assets/garbageOverflow.png";

export default function UserIssues({ issues }) {
  const recentIssues = issues.slice(0, 3);

  return (
    <section id="userIssues">
      <div className="userIssues">
        <div className="issueHeader">
          <h3>My Recent Issues</h3>
          <button>View All</button>
        </div>

        <div className="userissueGrid">
          {recentIssues.map((userissue) => (
            <div className="userissue" key={userissue._id}>
              <div>{userissue.status}</div>

              <div>
                <img
                  src={userissue.image || garbage}
                  alt={userissue.title}
                />
              </div>

              <div>
                <h4>{userissue.title}</h4>
                <p>{userissue.location}</p>

                <p>
                  Reported:{" "}
                  {new Date(userissue.createdAt).toLocaleDateString()}
                </p>
              </div>

              <button>View Details</button>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}