import React, { useState } from 'react';

function App() {
  const [nombre, setNombre] = useState('');
  const [mensaje, setMensaje] = useState('');

  const enviarNombre = async () => {
    try {
      const response = await fetch('http://localhost:5000/api/saludo', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ nombre }),
      });

      if (!response.ok) {
        throw new Error('Error en la respuesta del servidor');
      }

      const data = await response.json();
      setMensaje(data.mensaje);
    } catch (error) {
      console.error(error);
      setMensaje('Error al conectarse con el servidor.');
    }
  };

  return (
    <div style={{ padding: 20 }}>
      <h1>React + Flask (con fetch)</h1>
      <input
        type="text"
        placeholder="Ingresa tu nombre"
        value={nombre}
        onChange={(e) => setNombre(e.target.value)}
      />
      <button onClick={enviarNombre}>Enviar</button>
      <p>{mensaje}</p>
    </div>
  );
}

export default App;
