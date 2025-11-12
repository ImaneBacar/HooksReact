
function MovieCard({ titre, description, posterURL, note }) {
  return (
    <div style={{
      border: "1px solid #ccc",
      borderRadius: "10px",
      width: "200px",
      padding: "10px",
      textAlign: "center",
      backgroundColor: "#f9f9f9"
    }}>
      <img src={posterURL} alt={titre} style={{ width: "100%", borderRadius: "10px" }} />
      <h3>{titre}</h3>
      <p>{description}</p>
      <p>⭐ {note}</p>
    </div>
  );
}

export default MovieCard;
