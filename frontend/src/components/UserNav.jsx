import "../Css/UserNav.css";

import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import {
  MapPin,
  ArrowUpRight,
  Menu,
  X,
} from "lucide-react";

function UserNav() {
  const [menuOpen, setMenuOpen] = useState(false);
  const navigate = useNavigate();

  const handleLogout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("user");
    navigate("/login", { replace: true });
  };

  const closeMenu = () => {
    setMenuOpen(false);
  };

  return (
    <nav className="userNavbar">
      <a
        href="#welcomeSection"
        className="userLogo"
        onClick={closeMenu}
      >
        <span className="userLogoIconBox">
          <MapPin className="userLogoIcon" />
        </span>

        <span className="userLogoText">
          FixMyCity
        </span>
      </a>

      <button
        type="button"
        className="userMenuBtn"
        onClick={() => setMenuOpen((prev) => !prev)}
        aria-label="Toggle navigation menu"
        aria-expanded={menuOpen}
      >
        {menuOpen ? <X /> : <Menu />}
      </button>

      <div
        className={`userMobileMenu ${
          menuOpen ? "userMenuOpen" : ""
        }`}
      >
        <div className="usernavLinks">
          <a href="#welcomeSection" onClick={closeMenu}>
            Home
          </a>

          <a href="#userIssues" onClick={closeMenu}>
            My Issues
          </a>

          <a href="#reportIssue" onClick={closeMenu}>
            Report Issue
          </a>

          <Link to="/profile" onClick={closeMenu}>
            Profile
          </Link>
        </div>

        <div className="userNavBottomActions">
          <Link
            className="reportBtn"
            to="/reportIssue"
            onClick={closeMenu}
          >
            <span>Report Issue</span>
            <ArrowUpRight />
          </Link>

          <button
            className="userLogoutBtn"
            onClick={handleLogout}
          >
            Logout
          </button>
        </div>
      </div>
    </nav>
  );
}

export default UserNav;