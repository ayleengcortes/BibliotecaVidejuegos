import React, { useState } from 'react';
import GameCard from '../components/GameCard';
import GameForm from '../components/GameForm';
import useLocalStorage from '../hooks/useLocalStorage';

function MiBibliotecaPage() {
  const [library, setLibrary] = useLocalStorage('game_library', []);
  const [currentEdit, setCurrentEdit] = useState(null);

  const handleSaveGame = (gameData) => {
    if (currentEdit) {
      setLibrary(library.map(game => game.id === gameData.id ? gameData : game));
      setCurrentEdit(null);
    } else {
      setLibrary([...library, gameData]);
    }
  };

  const handleEditGame = (game) => {
    setCurrentEdit(game);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleDeleteGame = (id) => {
    if (window.confirm('¿Seguro que deseas eliminar este juego de tu biblioteca?')) {
      setLibrary(library.filter(game => game.id !== id));
    }
  };

  const handleCancelEdit = () => {
    setCurrentEdit(null);
  };

  return (
    <div className="row">
      <div className="col-lg-4 mb-4">
        <GameForm 
          currentEdit={currentEdit} 
          onSave={handleSaveGame} 
          onCancel={handleCancelEdit} 
        />
      </div>
      <div className="col-lg-8">
        <h2 className="mb-4 fw-bold" style={{color: 'var(--primary-yellow)'}}>Mi Biblioteca</h2>
        <div className="row">
          {library.length > 0 ? (
            library.map(game => (
              <GameCard 
                key={game.id} 
                game={game} 
                onEdit={handleEditGame}
                onDelete={handleDeleteGame}
                isLibrary={true} 
              />
            ))
          ) : (
            <div className="col-12 text-center mt-5">
              <h5 className="text-muted">Tu biblioteca está vacía.</h5>
              <p className="text-muted">¡Explora y añade algunos juegos o créalos manualmente!</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

export default MiBibliotecaPage;
