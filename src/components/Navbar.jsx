 import { MapPin,ArrowUpRight } from "lucide-react";
 import {Link} from 'react-router-dom';
 import '../Css/Navbar.css';
 function Navbar(){
 return <section className="Navbar">
  <div className="navbar">
    <a href="#home" className="logo">
      <span className="logoContainer"><MapPin className="mapIcon" /> </span>
<span><h2>FixMyCity</h2></span>
 
    </a>
    <nav className="navigation">
      <a href="">Home</a>
      <a href="#issues">Issues</a>
      <a href="#howitworks">How it works</a>
      <a href= "#about">About</a>
    </nav>
    <div className="btns">
      <Link to='/login' className="loginBtn">Login</Link>
<button className="reportBtn">Report Issue<ArrowUpRight/></button>    </div>
  </div>
 </section>
}
export default Navbar;