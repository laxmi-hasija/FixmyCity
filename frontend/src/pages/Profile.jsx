import { Link } from "react-router-dom";
import '../Css/Profile.css';
import {
  ArrowLeft,
  User,
  Mail,
  Phone,
  MapPin,
  Edit3,
  LogOut,
  FileText,
  CheckCircle,
  Clock,
} from "lucide-react";


function Profile() {
  return (
    <div className="profilePage">

      {/* Top Section */}
      <div className="profileTopSection">
        <Link to="/" className="backToHomeBtn">
          <ArrowLeft size={18} />
          <span>Back To Home</span>
        </Link>

        <h1>My Profile</h1>
        <p>Manage your account and view your activity</p>
      </div>

      {/* Profile Header */}
      <section className="profileHeader">

        <div className="profileAvatar">
          <User size={42} />
        </div>

        <div className="profileUserInfo">
          <h2>Laxmi</h2>
          <p>laxmi@email.com</p>
          <span className="citizenBadge">Citizen</span>
        </div>

      </section>

      {/* Personal Information */}
      <section className="profileSection">

        <h3>Personal Information</h3>

        <div className="profileInfoGrid">

          <div className="profileInfoItem">
            <div className="infoIcon">
              <User size={19} />
            </div>

            <div>
              <span>Full Name</span>
              <strong>Laxmi</strong>
            </div>
          </div>

          <div className="profileInfoItem">
            <div className="infoIcon">
              <Mail size={19} />
            </div>

            <div>
              <span>Email</span>
              <strong>laxmi@email.com</strong>
            </div>
          </div>

          <div className="profileInfoItem">
            <div className="infoIcon">
              <Phone size={19} />
            </div>

            <div>
              <span>Phone</span>
              <strong>+91 XXXXX XXXXX</strong>
            </div>
          </div>

          <div className="profileInfoItem">
            <div className="infoIcon">
              <MapPin size={19} />
            </div>

            <div>
              <span>Location</span>
              <strong>Delhi, India</strong>
            </div>
          </div>

        </div>

      </section>

      {/* Activity */}
      <section className="profileSection">

        <h3>My Activity</h3>

        <div className="activityGrid">

          <div className="activityCard">
            <div className="activityIcon">
              <FileText size={21} />
            </div>

            <div>
              <strong>12</strong>
              <span>Issues Reported</span>
            </div>
          </div>

          <div className="activityCard">
            <div className="activityIcon">
              <CheckCircle size={21} />
            </div>

            <div>
              <strong>8</strong>
              <span>Resolved</span>
            </div>
          </div>

          <div className="activityCard">
            <div className="activityIcon">
              <Clock size={21} />
            </div>

            <div>
              <strong>3</strong>
              <span>Pending</span>
            </div>
          </div>

        </div>

      </section>

      {/* My Issues */}
      <section className="profileSection">

        <div className="sectionHeading">
          <h3>My Reported Issues</h3>

          <Link to="/view-issues">
            View All
          </Link>
        </div>

        <div className="reportedIssue">

          <div>
            <span className="issueId">FM001</span>
            <h4>Road Pothole</h4>
            <p>Main Road</p>
          </div>

          <span className="issueStatus pending">
            Pending
          </span>

        </div>

        <div className="reportedIssue">

          <div>
            <span className="issueId">FM004</span>
            <h4>Street Light Not Working</h4>
            <p>Sector 12</p>
          </div>

          <span className="issueStatus progress">
            In Progress
          </span>

        </div>

        <div className="reportedIssue">

          <div>
            <span className="issueId">FM007</span>
            <h4>Garbage Overflow</h4>
            <p>Central Market</p>
          </div>

          <span className="issueStatus resolved">
            Resolved
          </span>

        </div>

      </section>

      {/* Actions */}
      <div className="profileActions">

        <button className="editProfileBtn">
          <Edit3 size={18} />
          Edit Profile
        </button>

        <button className="logoutBtn">
          <LogOut size={18} />
          Logout
        </button>

      </div>

    </div>
  );
}

export default Profile;