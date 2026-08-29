import { FaRegCopyright } from "react-icons/fa";
import '../Css/UserFooter.css';
export default function UserFooter() {
  return (
    <footer className="userFooter">
      <p><FaRegCopyright/> 2026 FixMyCity. Together, we can make our city better.</p>

      <div className="footerLinks">
        <a href="/home">Home</a>
        <a href="/issues">Issues</a>
        <a href="/report-issue">Report Issue</a>
        <a href="/profile">Profile</a>
      </div>
    </footer>
  );
}