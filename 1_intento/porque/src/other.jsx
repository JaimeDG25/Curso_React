import React, { useState } from "react";


function Others() {
    const [nombre, setNombre] = useState("");

  return (
    <>
      <input 
        value={nombre}
        onChange={(e) => setNombre(e.target.value)}
      />
      <p>Hola {nombre}</p>
    </>
  );     
}
export default Others;