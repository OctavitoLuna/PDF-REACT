import React from 'react';

function PageControls({ onRotate, onDelete }) {
  return (
    <div>
      <button onClick={onRotate}>Rotar Página</button>
      <button onClick={onDelete}>Eliminar Página</button>
    </div>
  );
}

export default PageControls;
