import { useState } from "react";
import { moviesData } from "./data/Movies";
import MovieList from "./components/MovieList";
import Filter from "./components/Filter";
import AddMovieForm from "./components/AddMovieForm";

function App() {
  const [movies, setMovies] = useState(moviesData);
  const [filter, setFilter] = useState({ title: "", note: 0 });

  const addMovie = (newMovie) => {
    setMovies([...movies, newMovie]);
  };

  const handleFilterChange = (newFilter) => {
    setFilter(newFilter);
  };

  const filteredMovies = movies.filter((movie) =>
    movie.titre.toLowerCase().includes(filter.title.toLowerCase()) &&
    movie.note >= filter.note
  );

  return (
    <div style={{ padding: "20px" }}>
      <h1>Ma Collection de Films</h1>

      <Filter onFilterChange={handleFilterChange} />
      <AddMovieForm onAddMovie={addMovie} />
      <MovieList movies={filteredMovies} />
    </div>
  );
}

export default App;
