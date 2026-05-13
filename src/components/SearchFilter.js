import React, { useState } from 'react';

function SearchFilter({ onSearch }) {
  const [searchTerm, setSearchTerm] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    onSearch(searchTerm);
  };

  return (
    <form className="d-flex mb-4" onSubmit={handleSubmit}>
      <input
        type="search"
        className="form-control me-2 bg-dark text-light border-secondary"
        placeholder="Buscar juegos (Ej: Zelda, Mario...)"
        value={searchTerm}
        onChange={(e) => setSearchTerm(e.target.value)}
      />
      <button className="btn btn-primary fw-bold px-4" type="submit">Buscar</button>
    </form>
  );
}

export default SearchFilter;
