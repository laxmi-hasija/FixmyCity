import '../Css/Issues.css'
import { ArrowRight } from "lucide-react";
import { useState } from "react";
function Issue() {
  const issues = [
    {
      issueId: "FM001",
      title: "Road Pathole",
      location: "Main Road",
      status: "Pending",
      reported: "2 hours ago",
    },

    {
      issueId: "FM002",
      title: "Street Light Not Working",
      location: "Sector 12",
      status: "In Progress",
      reported: "5 hours ago",
    },
    {
      issueId: "FM003",
      title: "Garbage Overflow",
      location: "MG Road",
      status: "Resolved",
      reported: "2 days ago",
    },
    {
      issueId: "FM004",
      title: "Water Leakage",
      location: "Sector 10",
      status: "Pending",
      reported: "5 hours ago",
    },
    {
      issueId: "FM005",
      title: "Open Manhole",
      location: "Sector 12, Main Road",
      status: "Pending",
      reported: "6 hours ago",
    },
  ];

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
              
              <button className='viewIssue'>View Issue<ArrowRight/></button>
              
            </div>))):(<p>No Issue Found</p>)
          }
        </div>
        <button className="displayBtn">View All Issues<ArrowRight/>
        </button>
      </div>
    </section>
  );
}
export default Issue;
