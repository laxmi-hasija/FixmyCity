export default function UserIssues(){
  return(
    <section id="userIssues">
      <div className="userIssues">
        <div className="issueHeader">
          <h3>My Recent Issues</h3>
          <button>View All</button>
        </div>
        <div className="issueGrid">
          <div className="issue">
            <div>issue status</div>
            <div>
              <div>  <img></img></div>
            </div>
            <div>
              <h4>Garbage overflow</h4>
              <p>Sector 15,sonipat</p>
              <p>Reported : Aug 26,2026</p>
              
            </div>
          <button>View Details</button>

          </div>
        </div>
      </div>
    </section>
  )
}