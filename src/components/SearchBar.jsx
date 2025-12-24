import React from "react";

const SearchBar = ({ searchQuery, setSearchQuery, fetchMovies }) => {
  return (
    <div>
      <input
        type="text"
        placeholder="Search movies..."
        value={searchQuery}
        onChange={(e) => setSearchQuery(e.target.value)}
      />
      <button onClick={fetchMovies}>Search</button>
    </div>
  );
};

export default SearchBar;
