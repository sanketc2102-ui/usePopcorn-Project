import { useEffect, useState } from "react";
import StarComponent from "./StarComponent";

const API_KEY = "94ee2d60";

export default function MoviesDetials({
  slectedId,
  onClickBack,
  onAddMovie,
  watched,
}) {
  const [movie, setMovie] = useState({});

  const isWached = watched.map((movie) => movie.imdbID).includes(slectedId);
  const userRatingOfWachedMovie = watched?.find(
    (movie) => movie.imdbID === slectedId,
  )?.userRating;

  const {
    Actors,
    Director,
    Plot,
    Genre,
    imdbRating,
    Released,
    Runtime,
    Title,
    Poster,
    imdbID,
    Type,
  } = movie;

  useEffect(
    function () {
      if (!Title) return;
      document.title = `${Type} | ${Title}`;

      return () => (document.title = "usePopcorn");
    },
    [Title],
  );

  const [userRating, setUserRating] = useState(null);

  function hanldeMoivesAdd() {
    let movieAddToWachedList = {
      userRating,
      Title,
      Poster,
      imdbRating,
      imdbID,
      runtime: Runtime.split(" ")[0],
    };

    onAddMovie(movieAddToWachedList);
    onClickBack();
  }

  useEffect(
    function () {
      async function fetchMoviById() {
        const res = await fetch(
          `https://www.omdbapi.com/?apikey=${API_KEY}&i=${slectedId}`,
        );
        const data = await res.json();
        setMovie(data);
        setUserRating(null);
      }

      fetchMoviById();
    },
    [slectedId],
  );

  return (
    <div className="details">
      <header>
        <img src={Poster} alt={Title} />
        <div className="details-overview">
          <h2>{Title}</h2>
          <p>
            {Released} &bull; {Runtime}
          </p>
          <p>{Genre}</p>
          <p>⭐{imdbRating} IMDB rating </p>
        </div>
      </header>
      <button className="btn-back" onClick={onClickBack}>
        &larr;
      </button>

      <section>
        <div className="rating">
          {isWached ? (
            `you have rated this movie with ${userRatingOfWachedMovie} 🌟`
          ) : (
            <>
              <StarComponent
                maxRating={10}
                size={24}
                onRating={setUserRating}
              />
              {userRating && (
                <button className="btn-add" onClick={hanldeMoivesAdd}>
                  + add to list
                </button>
              )}
            </>
          )}
        </div>
        <p>{Plot}</p>
        <p>starring {Actors}</p>
        <p>Directed by {Director}</p>
      </section>
    </div>
  );
}
