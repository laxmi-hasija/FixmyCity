import { Link } from "react-router-dom";
import { ArrowLeft } from "lucide-react";
import { useState } from "react";
import axios from "axios";
import "../../Css/SignUp.css";
import API_URL from "../../utils/api";
function Signup() {
  const [name,setName] = useState("");
  const [email,setEmail] = useState("");
  const [password,setPassword] = useState("");
  const [confirmpassword,setConfirmPassword] = useState("");

  let handleName = (e)=>{
    setName(e.target.value);

  }
  let handleEmail = (e)=>{
    setEmail(e.target.value);

  }
  let handlePassword = (e)=>{
    setPassword(e.target.value);

  }
  let handleConfirmPassword = (e)=>{
    setConfirmPassword(e.target.value);

  }
  let handleSubmit= async(e)=>{
    e.preventDefault();
    if(password!=confirmpassword){
      alert("Password doesn't match")
      return;
    }
    try{
      
    const response = await axios.post(  `${API_URL}/api/auth/signup`, {
      name, email , password
    });
    console.log(response.data);
     alert("User registered successfully!");
    }
    catch(error){
      console.log(error.response);
        alert(error.response.data.message);
    }
    finally{
      setName("");
      setEmail("");
      setPassword("");
      setConfirmPassword("");
    }
  }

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

        <form className="form" onSubmit={handleSubmit}>
          <div className="formField">
            {" "}
            <label className="label">Full Name</label>
            <input type="text" placeholder="Enter your full name" value={name} onChange={handleName}/>
          </div>
          <div className="formField">
            {" "}
            <label className="label">Email</label>
            <input type="email" placeholder="Enter your email" value={email} onChange={handleEmail}/>
          </div>
          <div className="formField">
            <label className="label">Password</label>
            <input type="password" placeholder="Create a password" value={password} onChange={handlePassword} />
          </div>
          <div className="formField">
            {" "}
            <label className="label">Confirm Password</label>
            <input type="password" placeholder="Confirm your password" value={confirmpassword} onChange={handleConfirmPassword}/>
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
