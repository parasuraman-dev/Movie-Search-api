import React, { useState, useEffect } from "react";
import { fetchMovies } from "./api";
import SearchBar from "./SearchBar";
import MovieList from "./MovieList";
import "./App.css"; // Import the CSS file

const App = () => {
  const [movies, setMovies] = useState([]);
  const [searchTerm, setSearchTerm] = useState("");

  const searchMovies = async (term) => {
    if (term) {
      const data = await fetchMovies(term);
      setMovies(data.Search || []);
    }
  };

  useEffect(() => {
    searchMovies("Avengers"); // Default search
  }, []);

  return (
    <div className="container">
      <h1>Movie Search App</h1>
      <SearchBar setSearchTerm={setSearchTerm} searchMovies={searchMovies} />
      <MovieList movies={movies} />
    </div>
  );
};

export default App;
