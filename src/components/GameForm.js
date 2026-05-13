import React, { useState, useEffect } from 'react';

function GameForm({ currentEdit, onSave, onCancel }) {
  const [formData, setFormData] = useState({
    name: '',
    status: 'Pendiente',
    rating: '',
    image: ''
  });

  useEffect(() => {
    if (currentEdit) {
      setFormData(currentEdit);
    } else {
      setFormData({ name: '', status: 'Pendiente', rating: '', image: '' });
    }
  }, [currentEdit]);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!formData.name.trim()) return;
    
    onSave({
      ...formData,
      id: formData.id || Date.now()
    });
    setFormData({ name: '', status: 'Pendiente', rating: '', image: '' });
  };

  return (
    <div className="card p-4 mb-4">
      <h4 className="card-title mb-4 fw-bold" style={{color: 'var(--primary-orange)'}}>
        {currentEdit ? 'Editar Juego' : 'Añadir Juego Manualmente'}
      </h4>
      <form onSubmit={handleSubmit}>
        <div className="mb-3">
          <label className="form-label text-light">Nombre del Juego</label>
          <input 
            type="text" 
            className="form-control bg-dark text-light border-secondary" 
            name="name" 
            value={formData.name} 
            onChange={handleChange} 
            required 
          />
        </div>
        <div className="mb-3">
          <label className="form-label text-light">Estado</label>
          <select 
            className="form-select bg-dark text-light border-secondary" 
            name="status" 
            value={formData.status} 
            onChange={handleChange}
          >
            <option value="Pendiente">Pendiente</option>
            <option value="Jugando">Jugando</option>
            <option value="Completado">Completado</option>
          </select>
        </div>
        <div className="mb-3">
          <label className="form-label text-light">Rating (0-5)</label>
          <input 
            type="number" 
            step="0.1"
            min="0"
            max="5"
            className="form-control bg-dark text-light border-secondary" 
            name="rating" 
            value={formData.rating} 
            onChange={handleChange} 
          />
        </div>
        <div className="mb-4">
          <label className="form-label text-light">URL de Imagen (Opcional)</label>
          <input 
            type="url" 
            className="form-control bg-dark text-light border-secondary" 
            name="image" 
            value={formData.image} 
            onChange={handleChange} 
          />
        </div>
        <div className="d-flex gap-2">
          <button type="submit" className="btn btn-primary flex-grow-1 fw-bold">
            {currentEdit ? 'Actualizar' : 'Guardar'}
          </button>
          {currentEdit && (
            <button type="button" className="btn btn-secondary flex-grow-1 fw-bold" onClick={onCancel}>
              Cancelar
            </button>
          )}
        </div>
      </form>
    </div>
  );
}

export default GameForm;
