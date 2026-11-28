import { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";
import { ArrowLeft, MapPin, CalendarDays } from "lucide-react";
import axios from "axios";

import "../Css/ViewIssueDetail.css";
import API_URL, { getImageUrl } from "../utils/api";

export default function ViewIssueDetail() {
  const { id } = useParams();

  const [issue, setIssue] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const getIssueById = async () => {
    try {
      const response = await axios.get(
        `${API_URL}/api/issues/${id}`
      );

      setIssue(response.data.issue);
    } catch (error) {
      console.log(error.response?.data || error.message);

      setError(
        error.response?.data?.message ||
          "Unable to fetch issue details"
      );
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    getIssueById();
  }, [id]);

  if (loading) {
    return (
      <section className="viewIssueDetailPage">
        <p className="detailMessage">
          Loading issue details...
        </p>
      </section>
    );
  }

  if (error) {
    return (
      <section className="viewIssueDetailPage">
        <p className="detailMessage">{error}</p>

        <Link to="/issues" className="backToIssues">
          <ArrowLeft />
          Back to Issues
        </Link>
      </section>
    );
  }

  if (!issue) {
    return (
      <section className="viewIssueDetailPage">
        <p className="detailMessage">
          Issue not found.
        </p>
      </section>
    );
  }

  const statusClass = issue.status
    ?.toLowerCase()
    .replaceAll(" ", "-");

  return (
    <section className="viewIssueDetailPage">
      <div className="issueDetailContainer">
        <Link to="/issues" className="backToIssues">
          <ArrowLeft />
          Back to Issues
        </Link>

        <div className="issueDetailCard">
          {issue.image && (
            <div className="issueDetailImage">
              <img
                src={getImageUrl(issue.image)}
                alt={issue.title}
              />
            </div>
          )}

          <div className="issueDetailContent">
            <span
              className={`detailStatus ${statusClass}`}
            >
              {issue.status}
            </span>

            <h1>{issue.title}</h1>

            <p className="issueCategory">
              Category: {issue.category}
            </p>

            <div className="issueInformation">
              <div>
                <MapPin />
                <span>{issue.location}</span>
              </div>

              <div>
                <CalendarDays />

                <span>
                  Reported on{" "}
                  {new Date(
                    issue.createdAt
                  ).toLocaleDateString("en-IN", {
                    day: "numeric",
                    month: "long",
                    year: "numeric",
                  })}
                </span>
              </div>
            </div>

            <div className="descriptionSection">
              <h2>Issue Description</h2>

              <p>{issue.description}</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
