import { useEffect, useState } from "react";
import NavBar from "./components/NavBar";
import Logo from "./components/Logo";
import SearchBar from "./components/SearchBar";
import Result from "./components/Result";
import Main from "./components/Main";
import Box from "./components/Box";
import SearchedMoviesList from "./components/SearchedMoviesList";
import Summery from "./components/Summery";
import WatchedMoviesList from "./components/WatchedMoviesList";
import Loader from "./components/Loader";
import ErrorMsg from "./components/ErrorMsg";
import MoviesDetials from "./components/MoviesDetials";

const API_KEY = "94ee2d60";

export default function App() {
  const [query, setQuery] = useState("");
  const [movies, setMovies] = useState([]);
  const [watched, setWatched] = useState(function () {
    let storedMovies = JSON.parse(localStorage.getItem("wachedMovies"));
    return storedMovies || [];
  });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [slectedId, setSelectedId] = useState("");

  function hanldeBtnBack() {
    setSelectedId(null);
  }

  function hanldeAddMoviesToWachedList(movie) {
    setWatched((movies) => [...movies, movie]);
  }

  function handleRemoveMovieFrmWatchedList(id) {
    setWatched((movies) => movies.filter((movie) => movie.imdbID !== id));
  }

  useEffect(
    function () {
      const controller = new AbortController();

      async function fetchMovies() {
        setLoading(true);

        try {
          const res = await fetch(
            `https://www.omdbapi.com/?apikey=${API_KEY}&s=${query}`,
            { signal: controller.signal },
          );
          const data = await res.json();
          if (data.Response === "False") throw new Error("Movies Not Found");

          setError("");
          setMovies(data.Search);
        } catch (error) {
          if (error.name !== "AbortError") {
            console.log(error);
            setError(error.message);
          }
        } finally {
          setLoading(false);
        }
      }

      if (query.length < 3) {
        setMovies([]);
        return;
      }

      fetchMovies();

      return () => controller.abort();
    },
    [query],
  );

  useEffect(
    function () {
      localStorage.setItem("wachedMovies", JSON.stringify(watched));
    },
    [watched],
  );

  useEffect(function () {
    document.addEventListener("keydown", function (e) {
      if (e.key === "Escape") {
        hanldeBtnBack();
      }
    });

    () => document.removeEventListener("keydown");
  }, []);

  return (
    <>
      <NavBar>
        <Logo />
        <SearchBar query={query} setQuery={setQuery} />
        <Result movies={movies} />
      </NavBar>
      <Main>
        <Box>
          {loading && <Loader />}
          {error && <ErrorMsg errMsg={error} />}
          {!loading && !error && (
            <SearchedMoviesList movies={movies} setSelectedId={setSelectedId} />
          )}
        </Box>
        <Box>
          {slectedId ? (
            <MoviesDetials
              slectedId={slectedId}
              onClickBack={hanldeBtnBack}
              onAddMovie={hanldeAddMoviesToWachedList}
              watched={watched}
            />
          ) : (
            <>
              <Summery watched={watched} />
              <WatchedMoviesList
                watched={watched}
                onDeleteMovie={handleRemoveMovieFrmWatchedList}
              />
            </>
          )}
        </Box>
      </Main>
    </>
  );
}
