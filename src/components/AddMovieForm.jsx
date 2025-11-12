import { useState } from "react";

function AddMovieForm({ onAddMovie }) {
  const [formData, setFormData] = useState({
    titre: "",
    description: "",
    posterURL: "",
    note: ""
  });

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!formData.titre || !formData.posterURL) return alert("Champs requis !");
    onAddMovie({ ...formData, note: Number(formData.note) });
    setFormData({ titre: "", description: "", posterURL: "", note: "" });
  };

  return (
    <form onSubmit={handleSubmit} style={{ marginBottom: "20px" }}>
      <input name="titre" placeholder="Titre" value={formData.titre} onChange={handleChange} />
      <input name="description" placeholder="Description" value={formData.description} onChange={handleChange} />
      <input name="posterURL" placeholder="URL du poster" value={formData.posterURL} onChange={handleChange} />
      <input name="note" type="number" placeholder="Note" value={formData.note} onChange={handleChange} />
      <button type="submit">Ajouter</button>
    </form>
  );
}

export default AddMovieForm;
