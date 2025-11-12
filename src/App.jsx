import React, { useState, useEffect } from 'react';
import axios from 'axios';
import AddCarForm from './components/AddCarForm';

const CarCard = ({ auto, onDelete }) => {
  return (
    <div className="car-card">
      <div className="card-header">
        <h2>{auto.marca} {auto.modelo}</h2>
        <button className="delete-btn" onClick={() => onDelete(auto.id)}>
          &times;
        </button>
      </div>
      <ul>
        <li><span>Año:</span> {auto.año}</li>
        <li><span>Color:</span> {auto.color}</li>
        <li><span>Precio:</span> ${new Intl.NumberFormat('es-MX').format(auto.precio)} MXN</li>
      </ul>
    </div>
  );
};

function App() {
  const [autos, setAutos] = useState([]);
  const [error, setError] = useState(null);
  const API_URL = 'http://localhost:3001/autos';

  useEffect(() => {
    const fetchAutos = async () => {
      try {
        const response = await axios.get(API_URL);
        setAutos(response.data);
      } catch (err) {
        console.error("Error al recuperar los datos:", err);
        setError("Error, checar si el db json esta en el puerto 3001.");
      }
    };
    fetchAutos();
  }, []);

  const handleAddCar = async (newCar) => {
    try {
      const response = await axios.post(API_URL, newCar);
      setAutos([...autos, response.data]);
    } catch (err) {
      console.error("Error al agregar el carro:", err);
      setError("No se pudo agregar el carro.");
    }
  };

  const handleDelete = async (id) => {
    try {
      await axios.delete(`${API_URL}/${id}`);
      setAutos(autos.filter(auto => auto.id !== id));
    } catch (err) {
      console.error("Error al eliminar el carro:", err);
      setError("No se pudo eliminar el carro.");
    }
  };

  return (
    <div className="App">
      <header className="app-header">
        <h1>Catálogo de Carros</h1>
      </header>

      <AddCarForm onAdd={handleAddCar} />

      {error && <p className="error-message">{error}</p>}

      <div className="catalogo-grid">
        {autos.map(auto => (
          <CarCard key={auto.id} auto={auto} onDelete={handleDelete} />
        ))}
      </div>
    </div>
  );
}

export default App;