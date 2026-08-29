import '../Css/Issues.css'
import {Link} from "react-router-dom"
import { ArrowRight } from "lucide-react";
import { useState } from "react";
import issues from "../data/issues";
function Issue() {
 

  const displayedIssues =  issues.slice(0, 3);

  return (
    <section id="issues">
   
      <div className="issues">
        <div className="header">
          <h2>Issues Around You</h2>
          <p>Track Problems reported by citizens</p>
        </div>
     
        
        
   
        <div className="issueGrid">
          {displayedIssues.length>0 ? (displayedIssues.map((issue) => (
            <div className="issueCard" key={issue.issueId}>
            <div className='issueStatus'>
               <div className={`dot ${issue.status}`}></div>
              <p className="cardStatus">
            
             
                {issue.status}
              </p></div>  
             <div className='issueDetails'><h3>{issue.title}</h3>

              <p>{issue.location}</p>

              <p>{`Reported ${issue.reported}`}</p></div> 
              
              <Link to={`/issue/${issue.issueId}`} className='viewIssue'>View Issue<ArrowRight/></Link>
              
            </div>))):(<p>No Issue Found</p>)
          }
        </div>
        <Link to="/issues" className="displayBtn">View All Issues<ArrowRight/>
        </Link>
      </div>
    </section>
  );
}
export default Issue;
