import React, { useState, useCallback, memo } from "react";

const MovieItem = memo(({ movie, toggleFavorite }) => {
  return (
    <div>
      {movie.name}
      <button onClick={() => toggleFavorite(movie.id)}>
        {movie.fav? "Fav" : "Favorite"}
      </button>
    </div>
  );
});

const ToggleFavorite = () => {
  const [movies, setMovies] = useState([
    { id: 1, name: "Cricket", fav: false },
    { id: 2, name: "Football", fav: false },
    { id: 3, name: "Badminton", fav: false },
  ]);

  const toggleFavorite = useCallback((id) => {
    setMovies(prev => prev.map(m => m.id === id? {...m, fav:!m.fav} : m));
  }, []);

  return (
    <div>
      <h2>Toggle Favorite</h2>
      {movies.map(m => <MovieItem key={m.id} movie={m} toggleFavorite={toggleFavorite} />)}
    </div>
  );
};
export default ToggleFavorite;