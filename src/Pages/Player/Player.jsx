import "./Player.css";
import back_arr_icon from "../../assets/back_arrow_icon.png";
import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";

export default function Player() {
  const { id } = useParams();

  const navigate=useNavigate();

  const [apiData, setapiData] = useState({
    name: "",
    key: "",
    published_at: "",
    type: "",
  });

  const options = {
    method: "GET",
    headers: {
      accept: "application/json",
      Authorization:
        "Bearer eyJhbGciOiJIUzI1NiJ9.eyJhdWQiOiJhNmE2NjZjMDI1YzkyNDc5Y2I1NmU0ZDQ2MmM2MTM1NyIsIm5iZiI6MTc1NjcyNDExNy42MjUsInN1YiI6IjY4YjU3Yjk1Y2E1YjEwYzNjZDllMjI1YyIsInNjb3BlcyI6WyJhcGlfcmVhZCJdLCJ2ZXJzaW9uIjoxfQ.Gabr1WNIQ5IVdHL6CX9ypmq7TW3Ma0OUPE9wR2A2K48",
    },
  };

  useEffect(() => {
    fetch(
      `https://api.themoviedb.org/3/movie/${id}/videos?language=en-US`,
      options
    )
      .then((res) => res.json())
      .then((res) => setapiData(res.results[0]))
      .catch((err) => console.error(err));
  }, []);

  return (
    <div className="player">
      <img className="" src={back_arr_icon} alt=""   onClick={()=>{navigate(-2)}}/>
      <iframe
        width="90%"
        height=" 90%"
        src={`https://www.youtube.com/embed/${apiData.key}`}
        title="trailer"
        frameBorder="0"
        allowFullScreen
      ></iframe>
      <div className="player-info">
        <p>{apiData.published_at.slice(0, 10)}</p>
        <p>{apiData.name}</p>
        <p>{apiData.type}</p>
      </div>
    </div>
  );
}
