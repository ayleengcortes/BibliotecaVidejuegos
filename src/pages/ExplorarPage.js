import React, { useState, useEffect } from 'react';
import axios from 'axios';
import GameCard from '../components/GameCard';
import SearchFilter from '../components/SearchFilter';
import LoadingSpinner from '../components/LoadingSpinner';
import useLocalStorage from '../hooks/useLocalStorage';

function ExplorarPage() {
  const [games, setGames] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [library, setLibrary] = useLocalStorage('game_library', []);

  const fetchGames = async (searchQuery = '') => {
    setLoading(true);
    setError(null);
    try {
      const url = searchQuery 
        ? `http://localhost:5000/api/games?search=${encodeURIComponent(searchQuery)}`
        : `http://localhost:5000/api/games`;
      const response = await axios.get(url);
      setGames(response.data.results || []);
    } catch (err) {
      setError('Error al cargar los juegos. Verifica que el backend esté en ejecución (npm start en la carpeta backend).');
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchGames();
  }, []);

  const handleSearch = (term) => {
    fetchGames(term);
  };

  const handleAddToLibrary = (game) => {
    if (library.find(item => item.id === game.id)) {
      alert('¡El juego ya está en tu biblioteca!');
      return;
    }
    const newGame = {
      id: game.id,
      name: game.name,
      released: game.released,
      rating: game.rating,
      image: game.background_image,
      status: 'Pendiente'
    };
    setLibrary([...library, newGame]);
    alert(`${game.name} añadido a tu biblioteca.`);
  };

  return (
    <div>
      <h2 className="mb-4 fw-bold" style={{color: 'var(--primary-yellow)'}}>Explorar Juegos</h2>
      <SearchFilter onSearch={handleSearch} />
      
      {loading && <LoadingSpinner />}
      {error && <div className="alert alert-danger border-danger bg-dark text-danger">{error}</div>}
      
      {!loading && !error && (
        <div className="row">
          {games.length > 0 ? (
            games.map(game => (
              <GameCard 
                key={game.id} 
                game={game} 
                onAdd={handleAddToLibrary}
                isLibrary={false} 
              />
            ))
          ) : (
            <p className="text-center text-muted mt-5">No se encontraron juegos.</p>
          )}
        </div>
      )}
    </div>
  );
}

export default ExplorarPage;
