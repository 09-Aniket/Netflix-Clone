import "./Footer.css";
import youtube_icon from "../../assets/youtube_icon.png";
import Instgram_icon from "../../assets/instagram_icon.png";
import facebook_icon from "../../assets/facebook_icon.png";
import Twitter_icon from "../../assets/twitter_icon.png";

export default function Footer() {
  return (
    <div className="Footer">
      <div className="Footer_icons">
        <img className="" src={facebook_icon} alt="" />
        <img className="" src={Instgram_icon} alt="" />
        <img className="" src={Twitter_icon} alt="" />
        <img className="" src={youtube_icon} alt="" />
      </div>
      <ul>
        <li>Audi Description</li>
        <li> Help Center</li>
        <li> GIfts Cards</li>
        <li> Media Center</li>
        <li> Invesotors Relation</li>
        <li>Jobs</li>
        <li>Terms of Use</li>
        <li>Privacy</li>
        <li>Legal Notices</li>
        <li>Cookies Preferences</li>
        <li>Corporate Information</li>
        <li>Contact us</li>
      </ul>
      <p className="copy-right">&copy; 1997-2023 Netflix , Inc.</p>
    </div>
  );
}
