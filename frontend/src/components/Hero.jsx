import {
  CircleDot,
  ChevronRight,
  ArrowUpRight,
} from "lucide-react";

import { useNavigate } from "react-router-dom";
import mapImage from "../assets/mapImage.jpg";
import "../Css/Hero.css";

function Hero({ stats }) {
  const navigate = useNavigate();

  const handleExploreIssues = () => {
    navigate("/issues");
  };

  const handleReportIssue = () => {
    navigate("/reportIssue");
  };

  return (
    <section id="home" className="heroSection">
      <div className="hero">
        <div className="leftSection">
          <div className="heroBadge">
            <CircleDot className="badgeIcon" />
            YOUR CITY. YOUR VOICE.
          </div>

          <h1>
            <span className="firstline">
              See a problem?
            </span>

            <br />

            Make it Visible.

            <br />

            <span className="lastline">
              Fix it.
            </span>
          </h1>

          <p>
            Spot a civic issue? Report it in seconds,
            track its progress, and help make your
            neighborhood better.
          </p>

          <div className="btns">
            <button
              className="reportIssueBtn btn"
              onClick={handleReportIssue}
            >
              <span>Report an Issue</span>
              <ArrowUpRight />
            </button>

            <button
              className="exploreIssueBtn btn"
              onClick={handleExploreIssues}
            >
              <span>Explore Issues</span>
              <ChevronRight className="exploreIcon" />
            </button>
          </div>
        </div>

        <div className="rightCard">
          <div className="cityCard">
            <div className="rightCardheader">
              <div className="headerLeft">
                <p className="liveCity">
                  LIVE CITY VIEW
                </p>

                <h4>Your neighbourhood</h4>
              </div>

              <div className="liveBadge">
                <div className="dotIcon"></div>
                Live
              </div>
            </div>

            <div className="map">
              <img
                src={mapImage}
                alt="City map"
              />
            </div>

            <div className="statsAndViewMap">
              <div className="stats">
                <div>
                  <h4>{stats.activeIssues}</h4>
                  <p>Active Issues</p>
                </div>

                <div>
                  <h4>{stats.resolutionRate}%</h4>
                  <p>Resolution Rate</p>
                </div>
              </div>

              <div className="viewMapContainer">
                <h5>View Map</h5>
                <ArrowUpRight />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Hero;
