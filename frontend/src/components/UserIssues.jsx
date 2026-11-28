import "../Css/UserIssues.css";
import { useNavigate } from "react-router-dom";
import garbage from "../assets/garbageOverflow.png";
import API_URL, { getImageUrl } from "../utils/api";

export default function UserIssues({ issues, onDeleteIssue }) {
  const navigate = useNavigate();
  const recentIssues = issues.slice(0, 3);

  return (
    <section id="userIssues">
      <div className="userIssues">
        <div className="issueHeader">
          <h3>My Recent Issues</h3>
          <button onClick={() => navigate("/issues?filter=my")}>View All</button>
        </div>

        <div className="userissueGrid">
          {recentIssues.map((userissue) => (
            <div className="userissue" key={userissue._id}>
              <div>{userissue.status}</div>

              <div>
              {userissue.image && (
  <img
    src={getImageUrl(userissue.image)}
    alt={userissue.title}
  />
)}
              </div>

              <div>
                <h4>{userissue.title}</h4>
                <p>{userissue.location}</p>

                <p>
                  Reported:{" "}
                  {new Date(userissue.createdAt).toLocaleDateString()}
                </p>
              </div>

              <div className="userissueActions">
                <button
                  type="button"
                  className="viewDetailsBtn"
                  onClick={() => navigate(`/issue/${userissue._id}`)}
                >
                  View Details
                </button>

                {userissue.status === "Pending" && onDeleteIssue && (
                  <button
                    type="button"
                    className="deletePendingBtn"
                    onClick={() => onDeleteIssue(userissue._id)}
                  >
                    Delete
                  </button>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}