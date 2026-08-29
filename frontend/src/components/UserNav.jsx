import '../Css/UserNav.css';
import {Link} from "react-router-dom"
import { FaPlus } from "react-icons/fa";
function Usernav(){
 return (
    <nav className="userNavbar">
    <div className="logo">FixMyCity</div>
    <div className="usernavLinks">
      <a href="#welcomeSection">Home</a>
      <a href="#userStats">issues</a>
      <a href="#reportIssue">Report Issue</a>
      <Link to="/profile">Profile</Link>
    </div>
    <Link className="reportBtn" to='/reportIssue'><FaPlus/><span>Report Issue</span></Link>
  </nav >
 )
 }
 export default Usernav;