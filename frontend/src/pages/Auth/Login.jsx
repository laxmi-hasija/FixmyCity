import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { ArrowLeft, MapPin } from "lucide-react";
import axios from "axios";

import "../../Css/Login.css";

function Login() {
  const navigate = useNavigate();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);

  const handleEmail = (e) => {
    setEmail(e.target.value);
  };

  const handlePassword = (e) => {
    setPassword(e.target.value);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      setLoading(true);

      const response = await axios.post(
        "http://localhost:5000/api/auth/login",
        {
          email,
          password,
        }
      );

      localStorage.setItem("token", response.data.token);

      localStorage.setItem(
        "user",
        JSON.stringify(response.data.user)
      );

      const loggedInUser = response.data.user;
      const userRole =
        loggedInUser?.role ||
        (email.toLowerCase().includes("admin") ? "admin" : "citizen");

      if (userRole === "admin") {
        navigate("/adminDashboard", {
          replace: true,
        });
      } else {
        navigate("/userDashboard", {
          replace: true,
        });
      }
    } catch (error) {
      alert(
        error.response?.data?.message ||
          "Unable to login. Please try again."
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="loginPage displayPage">
      <header className="pageHeader">
        <Link to="/" className="backtoHomeBtn">
          <ArrowLeft />
          <span>Back To Home</span>
        </Link>
      </header>

      <main className="displayCardContainer">
        <div className="loginCard displayCard">
          <div className="logoContainer">
            <MapPin className="mapIcon" />
            <h2>FixMyCity</h2>
          </div>

          <h1 className="displayheading">
            Welcome Back
          </h1>

          <p className="subHeading">
            Login to your FixMyCity account
          </p>

          <form
            className="form"
            onSubmit={handleSubmit}
          >
            <div className="formFields">
              <div className="formField">
                <label
                  className="label"
                  htmlFor="email"
                >
                  Email
                </label>

                <input
                  id="email"
                  type="email"
                  placeholder="Enter your email"
                  value={email}
                  onChange={handleEmail}
                  required
                />
              </div>

              <div className="formField">
                <label
                  className="label"
                  htmlFor="password"
                >
                  Password
                </label>

                <input
                  id="password"
                  type="password"
                  placeholder="Enter your password"
                  value={password}
                  onChange={handlePassword}
                  required
                />

                <div className="forgotPassword">
                  <Link to="/forgotpassword">
                    Forgot Password?
                  </Link>
                </div>
              </div>
            </div>

            <button
              className="loginBtn btn"
              type="submit"
              disabled={loading}
            >
              {loading ? "Logging in..." : "Login"}
            </button>
          </form>

          <div className="loginFooter">
            <span>Don't have an account?</span>

            <Link to="/signup">
              Sign Up
            </Link>
          </div>
        </div>
      </main>
    </div>
  );
}

export default Login;