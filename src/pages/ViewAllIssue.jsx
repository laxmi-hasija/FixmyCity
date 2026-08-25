import "../Css/ViewIssueDetail.css";
import issues from "../data/issues";
const ViewAllIssues = () => {

  return (<section>
    <div className='headerSection'>
  <h1>All Issues</h1>
  <h3>Browse and track reported city issues</h3>

</div>
<div className='filterSection'>
  <input placeholder='Search issues'></input>
  <select>
  <option value="">Select Status</option>
  <option value="pending">Pending</option>
  <option value="in-progress">In Progress</option>
  <option value="resolved">Resolved</option>
</select>
 
  <select>
    <option value="">All Categories</option>
    <option value="roads">Roads</option>
    <option value="street-light">Street Light</option>
    <option value="garbage">Garbage</option>
    <option value="water">Water</option>
  </select>
<select>
  <option value="">Sort By</option>
  <option value="newest">Newest First</option>
  <option value="oldest">Oldest First</option>
  <option value="a-z">Title: A-Z</option>
  <option value="z-a">Title: Z-A</option>
</select>

</div>
<div className='issueGrid'>
  
     {issues.map((issue) => (
        <div className="issueCard" key={issue.issueId}>
          
          

        
            <span className="issueStatus">
              {issue.status}
            </span>

            <h3>{issue.title}</h3>

            <p>{issue.category}</p>
            <p>{issue.location}</p>

            <div className="issueCardBottom">
             
              <span>{`Reported ${issue.reported}`}</span>
            </div>

            <button className="viewIssueBtn">
              View Issue →
            </button>
          </div>

     
      ))}


 
    
  </div>

  </section>

  );
};

export default ViewAllIssues;