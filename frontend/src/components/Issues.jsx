import "../Css/Issues.css";
import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import { useEffect, useState } from "react";
import axios from "axios";
import API_URL, { getImageUrl } from "../utils/api";

function Issue() {
  const [issues, setIssues] = useState([]);

  const getAllIssues = async () => {
    try {
      const response = await axios.get(
        `${API_URL}/api/issues`
      );

      setIssues(response.data.issues || []);
    } catch (error) {
      console.log(
        error.response?.data || error.message
      );
    }
  };

  useEffect(() => {
    getAllIssues();
  }, []);

  const displayedIssues = issues.slice(0, 3);

  return (
    <section
      id="issues"
      className="homeIssuesSection"
    >
      <div className="issues">
        <div className="header">
          <h2>Issues Around You</h2>

          <p>Track problems reported by citizens</p>
        </div>

        <div className="issueGrid">
          {displayedIssues.length > 0 ? (
            displayedIssues.map((issue) => (
              <div
                className="issueCard"
                key={issue._id}
              >
                <div className="issueStatus">
                  <div
                    className={`dot ${issue.status
                      ?.toLowerCase()
                      .replaceAll(" ", "-")}`}
                  ></div>

                  <p className="cardStatus">
                    {issue.status}
                  </p>
                </div>

                {issue.image && (
                  <img
                    className="issueImage"
                    src={getImageUrl(issue.image)}
                    alt={issue.title}
                  />
                )}

                <div className="issueDetails">
                  <h3>{issue.title}</h3>

                  <p>{issue.location}</p>

                  <p>
                    Reported{" "}
                    {new Date(
                      issue.createdAt
                    ).toLocaleDateString()}
                  </p>
                </div>

                <Link
                  to={`/issue/${issue._id}`}
                  className="viewIssue"
                >
                  View Issue
                  <ArrowRight />
                </Link>
              </div>
            ))
          ) : (
            <p>No Issue Found</p>
          )}
        </div>

        <Link
          to="/issues"
          className="displayBtn"
        >
          View All Issues
          <ArrowRight />
        </Link>
      </div>
    </section>
  );
}

export default Issue;