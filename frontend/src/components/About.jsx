import { Building2, UsersRound } from "lucide-react";
import "../Css/About.css";

export default function About({ stats }) {

  return (
    <section id="about">
      <div className="aboutSection">
        <div className="header">
          <h2>About FixMyCity</h2>
          <p>Making our city better, one issue at a time.</p>
        </div>

        <p className="description">
          FixMyCity makes it easy for citizens to report local problems,
          track their progress, and see meaningful change in their community.
        </p>

        <div className="statsCards">
          <div className="stat">
            <h4 className="statNumber">{stats.totalIssues}+</h4>
            <p>Issues Reported</p>
          </div>

          <div className="stat">
            <h4 className="statNumber">{stats.resolvedIssues}+</h4>
            <p>Resolved Issues</p>
          </div>

          <div className="stat">
            <h4 className="statNumber">{stats.resolutionRate}%</h4>
            <p>Resolution Rate</p>
          </div>
        </div>

        <div className="whySection">
          <h3 className="whyFixMyCity">Why FixMyCity?</h3>

          <div className="bottomCards">
            <div className="bottomCard">
              <div className="headingAndIcon">
                <Building2 className="icon" />
                <h4>Better Cities</h4>
              </div>

              <p>
                Helping citizens report local issues and make their city
                cleaner, safer, and better.
              </p>
            </div>

            <div className="bottomCard">
              <div className="headingAndIcon">
                <UsersRound className="icon" />
                <h4>Better Community</h4>
              </div>

              <p>
                Connecting citizens to work together, raise their voices, and
                create positive change.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}