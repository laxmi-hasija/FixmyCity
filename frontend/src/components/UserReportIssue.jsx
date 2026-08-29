import { ArrowRight } from "lucide-react";
import {Link} from "react-router-dom";
import '../Css/UserReportIssue.css';
export default function UserReportIssue(){
  return (
  <div id="reportIssue">
    <h3>Have an issue to report?</h3>
    <Link to="/reportIssue"><ArrowRight/> Report Issue</Link>
  </div>)
}