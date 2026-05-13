import React from 'react';

function GameCard({ game, onAdd, onEdit, onDelete, isLibrary }) {
  return (
    <div className="col-md-4 col-sm-6 mb-4">
      <div className="card h-100 shadow">
        <img 
          src={game.background_image || game.image || 'https://via.placeholder.com/400x200/2a2a2a/FFD11A?text=No+Image'} 
          className="card-img-top" 
          alt={game.name} 
          style={{ height: '200px', objectFit: 'cover' }} 
        />
        <div className="card-body d-flex flex-column">
          <h5 className="card-title">{game.name}</h5>
          <p className="card-text mb-1">
            <small className="text-muted">Lanzamiento: {game.released || 'N/A'}</small>
          </p>
          <p className="card-text">
            <small className="text-muted">Rating: ⭐ {game.rating || 'N/A'}</small>
          </p>
          
          {isLibrary && (
            <p className="card-text text-warning mt-auto mb-3">
              <strong>Estado:</strong> {game.status || 'Pendiente'}
            </p>
          )}

          <div className="mt-auto pt-2">
            {!isLibrary ? (
              <button className="btn btn-primary w-100 fw-bold" onClick={() => onAdd(game)}>
                Añadir a Biblioteca
              </button>
            ) : (
              <div className="d-flex justify-content-between gap-2">
                <button className="btn btn-warning flex-grow-1 fw-bold" onClick={() => onEdit(game)}>
                  Editar
                </button>
                <button className="btn btn-danger flex-grow-1 fw-bold" onClick={() => onDelete(game.id)}>
                  Eliminar
                </button>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

export default GameCard;
