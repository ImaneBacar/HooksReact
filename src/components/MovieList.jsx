import MovieCard from "./MovieCard";

function MovieList({ movies }) {
  if (movies.length === 0) {
    return <p>Aucun film trouvé.</p>;
  }

  return (
    <div style={{ display: "flex", flexWrap: "wrap", gap: "15px" }}>
      {movies.map((movie, index) => (
        <MovieCard key={index} {...movie} />
      ))}
    </div>
  );
}

export default MovieList;
