import React, { useState } from 'react';

function FollowButton() {
  // Definimos el estado inicial como "Seguir"
  const [text, setText] = useState("Seguir");
  // Función para manejar el clic y cambiar el texto
  const cambioClick = () => {
    // Cambia el texto según su valor actual
    setText((prevText) => (prevText === "Seguir" ? "Siguiendo" : "Seguir"));
  };
  return (
    <button onClick={cambioClick}>
      {text}
    </button>
  );
}
export default FollowButton;
