import React, { useState } from "react";
import SearchBar from "./components/SearchBar";
import MovieList from "./components/MovieList";

function App() {
  const [searchQuery, setSearchQuery] = useState("");
  const [movies, setMovies] = useState([]);

  const API_KEY = "239d5b22";

  const fetchMovies = async () => {
    if (!searchQuery) return;

    const response = await fetch(
      `https://www.omdbapi.com/?s=${searchQuery}&apikey=${API_KEY}`
    );
    const data = await response.json();

    if (data.Search) {
      setMovies(data.Search);
    } else {
      setMovies([]);
    }
  };

  return (
    <div>
      <h1>🎬 Movie Search App</h1>

      <SearchBar
        searchQuery={searchQuery}
        setSearchQuery={setSearchQuery}
        fetchMovies={fetchMovies}
      />

      <MovieList movies={movies} />
    </div>
  );
}

export default App;

