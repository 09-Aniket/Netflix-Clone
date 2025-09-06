import "./TitleCards.css";
import Card_data from "../../assets/cards/Cards_data";
import { useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";

export default function Cards({ title, category }) {
  const [apiData, setapiData] = useState([]);

  // TO get reference of class card-list
  const cardsRef = useRef();

  const options = {
    method: "GET",
    headers: {
      accept: "application/json",
      Authorization:
        "Bearer eyJhbGciOiJIUzI1NiJ9.eyJhdWQiOiJhNmE2NjZjMDI1YzkyNDc5Y2I1NmU0ZDQ2MmM2MTM1NyIsIm5iZiI6MTc1NjcyNDExNy42MjUsInN1YiI6IjY4YjU3Yjk1Y2E1YjEwYzNjZDllMjI1YyIsInNjb3BlcyI6WyJhcGlfcmVhZCJdLCJ2ZXJzaW9uIjoxfQ.Gabr1WNIQ5IVdHL6CX9ypmq7TW3Ma0OUPE9wR2A2K48",
    },
  };

  const hadleWheel = (event) => {
    event.preventDefault();
    cardsRef.current.scrollLeft += event.deltaY;
  };

  useEffect(() => {
    fetch(
      `https://api.themoviedb.org/3/movie/${
        category ? category : "now_playing"
      }?language=en-US&page=1`,
      options
    )
      .then((res) => res.json())
      .then((res) => setapiData(res.results))
      .catch((err) => console.error(err));
    cardsRef.current.addEventListener("wheel", hadleWheel);
  });

  return (
    <div className="titlecards">
      <h2>{title ? title : "Popular on Netflix"}</h2>
      <div className="card-list" ref={cardsRef}>
        {apiData.map((card, ind) => {
          return (
            <Link  to={`/player/${card.id}`}     className="cards" key={ind}>
              <img
                src={`https://image.tmdb.org/t/p/w500` + card.backdrop_path}
                alt=""
              />
              <p>{card.original_title}</p>
            </Link>
          );
        })}
      </div>
    </div>
  );
}
