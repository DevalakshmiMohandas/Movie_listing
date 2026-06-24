import { useState, useEffect } from "react";
import "./App.css";

function App() {
  const [search, setSearch] = useState("");
  const [movies, setMovies] = useState([]);

  const API_KEY = "c1a8a7b3";

  const searchMovies = async (query = search) => {
    if (!query) return;

    try {
      const response = await fetch(
        `https://www.omdbapi.com/?s=${query}&apikey=${API_KEY}`
      );

      const data = await response.json();

      if (data.Search) {
        setMovies(data.Search);
      } else {
        setMovies([]);
        alert("Movie Not Found!");
      }
    } catch (error) {
      console.error(error);
    }
  };

  useEffect(() => {
    searchMovies("Avengers");
  }, []);

  return (
    <div className="container">
      <h1>CineVerse 🎬</h1>

      <div className="search-box">
        <input
          type="text"
          placeholder="Search your favorite movie..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          onKeyDown={(e) => {
            if (e.key === "Enter") {
              searchMovies();
            }
          }}
        />

        <button onClick={() => searchMovies()}>
          Search
        </button>
      </div>

      <h2 style={{ marginBottom: "15px" }}>
        Featured Movies
      </h2>

      {movies.length > 0 && (
        <p style={{ marginBottom: "20px" }}>
          Showing {movies.length} movies
        </p>
      )}

      <div className="movie-grid">
        {movies.map((movie) => (
          <div className="movie-card" key={movie.imdbID}>
            {movie.Poster !== "N/A" ? (
              <img
                src={movie.Poster}
                alt={movie.Title}
                onError={(e) => {
                  e.target.src =
                    "https://placehold.co/300x450/222222/FFFFFF?text=No+Poster";
                }}
              />
            ) : (
              <div className="no-poster">
                🎬
                <br />
                No Poster
              </div>
            )}

            <h3>{movie.Title}</h3>
            <p>📅 {movie.Year}</p>
            <p>🎞 {movie.Type}</p>
          </div>
        ))}
      </div>
    </div>
  );
}

export default App;