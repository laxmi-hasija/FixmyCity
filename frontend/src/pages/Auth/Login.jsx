import {Link} from 'react-router-dom';
import '../../Css/Login.css';
import { ArrowLeft, MapPin } from 'lucide-react';
import axios from "axios";

import { useState } from 'react';
import { useNavigate } from "react-router-dom";
function Login() {
  const navigate= useNavigate();
  const [email , setEmail] = useState("");
  const[password, setPassword] = useState("");
  let handleEmail = (e)=>{
    setEmail(e.target.value);
  }
  let handlePassword = (e)=>{
    setPassword(e.target.value);
  }
  let handleSubmit = async(e)=>{
    e.preventDefault();
    try{
      const response = await axios.post("http://localhost:5000/api/auth/login",{
        email,password
      })
      localStorage.setItem("token", response.data.token);

localStorage.setItem(
  "user",
  JSON.stringify(response.data.user)
)
      console.log(response.data);
      navigate('/userDashboard')
      
    }
    catch(error){
      alert(error.response.data.message);
    }

  }
  return (
    <div className="loginPage displayPage">

<div className='pageHeader'>
  <Link to="/" className='backtoHomeBtn'><ArrowLeft/><span>Back To Home</span></Link>
</div>
 <div className='displayCardContainer'>
  <div className="loginCard displayCard">
     <div className="logoContainer"><MapPin className="mapIcon" /> </div>
<span><h2>FixMyCity</h2></span>
        <h1 className='displayheading'>Welcome Back</h1>
        <p className='subHeading'>Login to your FixMyCity account</p>

        <form className='form' onSubmit={handleSubmit}>
          <div className='formFields'>
            <div className='email formField'>
     <label className='label'>Email</label>
          <input
            type="email"
            placeholder="Enter your email" value={email} onChange={handleEmail}
          />
</div>
          <div className='password formField'>
             <label className='label'>Password</label>
          <input
            type="password"
            placeholder="Enter your password" value={password} onChange={handlePassword}
          />

          <div className="forgotPassword">
            <Link to="forgotpassword">Forgot Password?</Link>
          </div>
          </div>
          </div>


         

          <button className="loginBtn btn" type="submit">
            Login
          </button>

        </form>

        <div className="loginFooter">
          <span>Don't have an account?</span>
          <Link to="/signup"> Sign Up</Link>
        </div>

      </div>
</div>
      
    </div>
  );
}

export default Login;