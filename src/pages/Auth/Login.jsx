import {Link} from 'react-router-dom';
import '../../Css/Login.css';
import { ArrowLeft } from 'lucide-react';
function Login() {
  return (
    <div className="loginPage displayPage">

<div className='pageHeader'>
  <Link to="/" className='backtoHomeBtn'><ArrowLeft/><span>Back To Home</span></Link>
</div>
 <div className='displayCardContainer'>
  <div className="loginCard displayCard">

        <h1 className='displayheading'>Welcome Back</h1>
        <p className='subHeading'>Login to your FixMyCity account</p>

        <form className='form'>
          <div className='formFields'>
            <div className='email formField'>
     <label className='label'>Email</label>
          <input
            type="email"
            placeholder="Enter your email"
          />
</div>
          <div className='password formField'>
             <label className='label'>Password</label>
          <input
            type="password"
            placeholder="Enter your password"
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