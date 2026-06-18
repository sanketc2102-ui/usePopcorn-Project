import { useEffect, useRef } from "react";

export default function SearchBar({ query, setQuery }) {
  const inputRef = useRef(null); // current = null

  useEffect(function () {
    document.addEventListener("keydown", function (e) {
      if (e.code === "Enter") {
        inputRef.current.focus();
        setQuery("");
      }
    });
  }, []);

  return (
    <input
      className="search"
      type="text"
      placeholder="Search movies..."
      value={query}
      onChange={(e) => setQuery(e.target.value)}
      ref={inputRef} // inpuref.current = <input />
    />
  );
}
