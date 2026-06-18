import React, { useEffect } from "react";

export default function SearchedMoviesList({ movies, setSelectedId }) {
  return (
    <ul className="list list-movies ">
      {movies?.map((movie) => (
        <li
          key={movie.imdbID}
          onClick={() =>
            setSelectedId((previousId) =>
              previousId !== movie.imdbID ? movie.imdbID : null,
            )
          }
        >
          <img src={movie.Poster} alt={`${movie.Title} poster`} />
          <h3>{movie.Title}</h3>
          <div>
            <p>
              <span>🗓</span>
              <span>{movie.Year}</span>
            </p>
          </div>
        </li>
      ))}
    </ul>
  );
}
