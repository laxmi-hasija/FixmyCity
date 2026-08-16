 import { MapPin,ArrowUpRight } from "lucide-react";
 import '../Css/Navbar.css';
 function Navbar(){
 return <section className="Navbar">
  <div className="navbar">
    <a href="#home" className="logo">
      <span className="logoContainer"><MapPin className="mapIcon" /> </span>
<span><h2>FixMyCity</h2></span>
 
    </a>
    <nav className="navigation">
      <a href="#home">Home</a>
      <a href="#issues">Issues</a>
      <a href="#howitworks">How it works</a>
      <a href= "#about">About</a>
    </nav>
    <div className="btns">
      <button className="loginBtn">Login</button>
<button className="reportBtn">Report Issue<ArrowUpRight/></button>    </div>
  </div>
 </section>
}
export default Navbar;