import  { useState } from "react";

function Filter({ onFilterChange }) {
  const [title, setTitle] = useState("");
  const [note, setNote] = useState(0);

  const handleChange = () => {
    onFilterChange({ title, note });
  };

  return (
    <div style={{ marginBottom: "20px" }}>
      <input
        type="text"
        placeholder="Rechercher par titre."
        value={title}
        onChange={(e) => { setTitle(e.target.value); handleChange(); }}
      />
      <input
        type="number"
        placeholder="Note minimum"
        value={note}
        min="0"
        max="5"
        onChange={(e) => { setNote(Number(e.target.value)); handleChange(); }}
      />
    </div>
  );
}

export default Filter;
