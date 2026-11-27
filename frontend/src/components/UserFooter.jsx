import { FaRegCopyright } from "react-icons/fa";
import { Link } from "react-router-dom";
import "../Css/UserFooter.css";

export default function UserFooter() {
  return (
    <footer className="userFooter">
      <p className="userFooterText">
        <FaRegCopyright />

        <span>
          2026 FixMyCity. Together, we can make our city better.
        </span>
      </p>

      <nav className="footerLinks">
        <a href="#welcomeSection">
          Home
        </a>

        <a href="#userIssues">
          My Issues
        </a>

        <a href="#reportIssue">
          Report Issue
        </a>

        <Link to="/profile">
          Profile
        </Link>
      </nav>
    </footer>
  );
}