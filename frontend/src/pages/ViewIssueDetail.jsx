import { useParams, Link } from "react-router-dom";
import garbage from "../assets/garbageOverflow.png";
import "../Css/ViewIssueDetail.css";
import issues from "../data/issues";
import { FaArrowLeft } from "react-icons/fa";

function ViewIssueDetail() {
  const { id } = useParams();
  console.log(id);

  const issue = issues.find((item) => item.issueId === id);
  return issue ? (
    <div className="viewIssueCard">
      <div className="topSection">
        <Link to="/issues" className="backtoissuebtn"><FaArrowLeft/>Back to Issues</Link>
        <div className="idAndStatus">
          <p className="issueid">{issue.issueId}</p>
          <p className="issueStatus">{issue.status}</p>
        </div>
        </div>
        <div className="mainSection">
          <div className="imageSection">
            <img src={garbage}></img>
          </div>
          <div className="detailSection">
            <h4 className="issueHeading">{issue.title}</h4>
            <p className="issueLocation">{issue.location}</p>
            <div className="issuedescription">
              <h4 className="DescriptionHeading">Description</h4>
            <p>
              {issue.description}
            </p>
            </div>
            
            <div className="mainSectionBottomDetails">  
              <div className="detail">
                <h4>Category</h4>
                <p>{issue.category}</p>
              </div>
              <div className="detail">
                <h4>Reported</h4>
                <p>{issue.reported}</p>
              </div>
              <div className="detail">
                <h4>Status</h4>
                <p>{issue.status}</p>
              </div>
</div>
          
          </div>
        </div>
        <div className="timelineSection"></div>
      </div>
  
  ) : (
    <div>Issuee Not found</div>
  );
}
export default ViewIssueDetail;
