import React, { useState } from 'react';

function AddCarForm({ onAdd }) {
  const [marca, setMarca] = useState('');
  const [modelo, setModelo] = useState('');
  const [año, setAño] = useState('');
  const [precio, setPrecio] = useState('');
  const [color, setColor] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!marca || !modelo || !año || !precio || !color) {
      alert('Ingrese todos los datos porfavor');
      return;
    }

    const newCar = {
      marca,
      modelo,
      año: parseInt(año), 
      precio: parseFloat(precio), 
      color,
    };

    onAdd(newCar); 
    setMarca('');
    setModelo('');
    setAño('');
    setPrecio('');
    setColor('');
  };

  return (
    <div className="form-container">
      <h2>Agregar un Nuevo Carro</h2>
      <form onSubmit={handleSubmit}>
        <input
          type="text"
          placeholder="Marca"
          value={marca}
          onChange={(e) => setMarca(e.target.value)}
        />
        <input
          type="text"
          placeholder="Modelo"
          value={modelo}
          onChange={(e) => setModelo(e.target.value)}
        />
        <input
          type="number"
          placeholder="Año"
          value={año}
          onChange={(e) => setAño(e.target.value)}
        />
        <input
          type="number"
          placeholder="Precio"
          value={precio}
          onChange={(e) => setPrecio(e.target.value)}
        />
        <input
          type="text"
          placeholder="Color"
          value={color}
          onChange={(e) => setColor(e.target.value)}
        />
        <button type="submit">Agregar Carro</button>
      </form>
    </div>
  );
}

export default AddCarForm;