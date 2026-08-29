import '../Css/Footer.css';
import { FaGithub, FaLinkedin, FaEnvelope, FaRegCopyright, FaHeart } from "react-icons/fa";
export default function Footer(){
return(<section id="footer">
  <div className='footer'>
    <div className='upperPart'>
      <div className='intro'>
        <h3 className='heading'>FixMyCity</h3><h4 className='subHeading'>Your City <br></br>Your Voice</h4>
        <p>Make our City Better Together</p>
      </div>
    
    <div className='quickLinks'>
      <h4 className='subHeading'>Quick Links</h4>
        <nav className="navlinks">
      <a href="#home">Home</a>
      <a href="#issues">Issues</a>
      <a href="#howitworks">How it works</a>
      <a href= "#about">About</a>
    </nav>
    </div>
    <div className='Connect'>
      <h4 className='subHeading'>Connect</h4>
      
        <nav className="socialLinks">
          <a href="https://www.linkedin.com/in/laxmihasija/" target='_blank' rel="noopener noreferrer"><FaLinkedin/></a>
          <a href="https://github.com/laxmi-hasija" target='_blank' rel="noopener noreferrer"><FaGithub/></a>
          <a href="mailto:laxmihasija03@gmail.com"><FaEnvelope/></a>
        </nav>
      
 </div>
    </div>
    <div className='lowerPart'>
      <p><FaRegCopyright/> 2026 FixMyCity</p>
      <p>Made with <FaHeart/> for better cities.</p>
    </div>
  </div>
</section>)
}