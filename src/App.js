import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import ExplorarPage from './pages/ExplorarPage';
import MiBibliotecaPage from './pages/MiBibliotecaPage';

function App() {
  return (
    <Router>
      <div className="App">
        <Navbar />
        <div className="container mt-4">
          <Routes>
            <Route path="/" element={<ExplorarPage />} />
            <Route path="/biblioteca" element={<MiBibliotecaPage />} />
          </Routes>
        </div>
      </div>
    </Router>
  );
}

export default App;
