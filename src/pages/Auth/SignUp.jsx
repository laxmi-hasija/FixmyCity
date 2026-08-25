import { Link } from "react-router-dom";
import { ArrowLeft } from "lucide-react";
import "../../Css/SignUp.css";
function Signup() {
  return (
    <div className="signupPage displayPage">
      <div className="pageHeader">
        <Link to="/" className="backtoHomeBtn">
          <ArrowLeft />
          <span>Back To Home</span>
        </Link>
      </div>
<div className="displayCardContainer">   <div className="signUpCard displayCard">
        <h1 className="displayheading">Create Account</h1>
        <p className="subHeading">Join FixMyCity today</p>

        <form className="form">
          <div className="formField">
            {" "}
            <label className="label">Full Name</label>
            <input type="text" placeholder="Enter your full name" />
          </div>
          <div className="formField">
            {" "}
            <label className="label">Email</label>
            <input type="email" placeholder="Enter your email" />
          </div>
          <div className="formField">
            <label className="label">Password</label>
            <input type="password" placeholder="Create a password" />
          </div>
          <div className="formField">
            {" "}
            <label className="label">Confirm Password</label>
            <input type="password" placeholder="Confirm your password" />
          </div>

          <button className="createAccountBtn btn" type="submit">
            Create Account
          </button>
        </form>

        <div className="signupFooter">
          <span>Already have an account?</span>
          <Link to="/login"> Login </Link>
        </div>
      </div></div>
   
    </div>
  );
}

export default Signup;
