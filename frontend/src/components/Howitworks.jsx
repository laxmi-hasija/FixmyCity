import "../Css/Howitworks.css";

import {
  MapPin,
  FileText,
  RefreshCw,
  CheckCircle2,
  ArrowRight,
} from "lucide-react";

export default function Howitworks() {
  return (
    <section id="howitworks">
      <div className="header">
        <h2>How It Works?</h2>

        <p>
          From noticing a problem to getting it fixed.
        </p>
      </div>

      <div className="workingCards">
        <div className="workingCard">
          <p className="number">01</p>

          <span className="icon">
            <MapPin />
          </span>

          <h3 className="heading">SPOT IT</h3>

          <p className="workingDescription">
            See a problem in your neighborhood.
          </p>
        </div>

        <ArrowRight className="connector" />

        <div className="workingCard">
          <p className="number">02</p>

          <span className="icon">
            <FileText />
          </span>

          <h3 className="heading">REPORT IT</h3>

          <p className="workingDescription">
            Add details, photo, and location.
          </p>
        </div>

        <ArrowRight className="connector" />

        <div className="workingCard">
          <p className="number">03</p>

          <span className="icon">
            <RefreshCw />
          </span>

          <h3 className="heading">TRACK IT</h3>

          <p className="workingDescription">
            Follow the progress of your report.
          </p>
        </div>

        <ArrowRight className="connector" />

        <div className="workingCard">
          <p className="number">04</p>

          <span className="icon">
            <CheckCircle2 />
          </span>

          <h3 className="heading">GET IT FIXED</h3>

          <p className="workingDescription">
            Know when your issue is fixed.
          </p>
        </div>
      </div>
    </section>
  );
}