import "./Home.css";
import Navbar from "../../Components/Navbar/Navbar.jsx";
import hero_banner from "../../assets/hero_banner.jpg";
import hero_title from "../../assets/hero_title.png";
import play_btn from "../../assets/play_icon.png";
import info_btn from "../../assets/info_icon.png";
import TitleCards from "../../Components/TitleCards/TitleCards.jsx";
import Footer from "../../Components/Footer/Footer.jsx";

export default function Home() {
  return (
    <div className="home">
      <Navbar />
      <div className="hero">
        <img className="banner-img" src={hero_banner} alt="" />
        <div className="hero-caption">
          <img className=" caption-img" src={hero_title} alt="" />
          <p>
            "The Protector" (2018) is a Netflix original Turkish fantasy-drama
            series about Hakan, a young shopkeeper in Istanbul who discovers he
            is the last member of a secret, ancient order tasked with protecting
            the city from powerful, mystical Immortals.
          </p>
          <div className="hero-btns">
            <button className="btn">
              <img className="play-btn" src={play_btn} alt="" />
              Play
            </button>
            <button className="btn info-btns ">
              <img className="info-btn" src={info_btn} alt="" />
              More Info
            </button>
          </div>
          <div className="title-cards">
            <TitleCards />
          </div>
        </div>
      </div>
      <div className="more-cards">
        <TitleCards title={"Blockbuster Movies"} category={"top_rated"} />
        <TitleCards title={"Only on Netflix"} category={"popular"} />
        <TitleCards title={"Top views"} category={"now_playing"} />
        <TitleCards title={"Upcomming Movies"} category={"upcoming"} />
      </div>
      <Footer />
    </div>
  );
}
