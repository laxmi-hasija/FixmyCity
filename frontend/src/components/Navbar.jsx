import { useState } from "react";
import {
  MapPin,
  ArrowUpRight,
  Menu,
  X,
} from "lucide-react";
import { Link, useNavigate } from "react-router-dom";

import "../Css/Navbar.css";

function Navbar() {
  const navigate = useNavigate();

  const [menuOpen, setMenuOpen] = useState(false);

  const closeMenu = () => {
    setMenuOpen(false);
  };

  const handleReportIssue = () => {
    navigate("/reportIssue");
    closeMenu();
  };

  return (
    <header className="navbarSection">
      <div className="navbar">
        <a
          href="#home"
          className="logo"
          onClick={closeMenu}
        >
          <span className="logoContainer">
            <MapPin className="mapIcon" />
          </span>

          <h2>FixMyCity</h2>
        </a>

        <button
          type="button"
          className="hamburgerBtn"
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label="Toggle navigation menu"
          aria-expanded={menuOpen}
        >
          {menuOpen ? <X /> : <Menu />}
        </button>

        <div
          className={`mobileMenu ${
            menuOpen ? "menuOpen" : ""
          }`}
        >
          <nav className="navigation">
            <a href="#home" onClick={closeMenu}>
              Home
            </a>

            <a href="#issues" onClick={closeMenu}>
              Issues
            </a>

            <a href="#howitworks" onClick={closeMenu}>
              How it works
            </a>

            <a href="#about" onClick={closeMenu}>
              About
            </a>
          </nav>

          <div className="navbarButtons">
            <Link
              to="/login"
              className="loginBtn"
              onClick={closeMenu}
            >
              Login
            </Link>

            <button
              type="button"
              className="reportBtn"
              onClick={handleReportIssue}
            >
              Report Issue
              <ArrowUpRight />
            </button>
          </div>
        </div>
      </div>
    </header>
  );
}

export default Navbar;