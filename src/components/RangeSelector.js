import React, { useState } from 'react';

function RangeSelector({ onAddRange }) {
  const [startPage, setStartPage] = useState('');
  const [endPage, setEndPage] = useState('');
  const [name, setName] = useState('');

  const handleAddRange = () => {
    if (startPage && endPage && name) {
      onAddRange({ startPage, endPage, name });
    }
  };

  return (
    <div>
      <input type="number" placeholder="Página de inicio" value={startPage} onChange={(e) => setStartPage(e.target.value)} />
      <input type="number" placeholder="Página final" value={endPage} onChange={(e) => setEndPage(e.target.value)} />
      <input type="text" placeholder="Nombre del rango" value={name} onChange={(e) => setName(e.target.value)} />
      <button onClick={handleAddRange}>Añadir Rango</button>
    </div>
  );
}

export default RangeSelector;
