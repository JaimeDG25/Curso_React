import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import Form from "./Forms";
import Tabla from "./Tables";

function App() {
  const [usuarios, setUsuarios] = useState([]);

  function agregarUsuario(nuevoUsuario) {
    setUsuarios([...usuarios, nuevoUsuario]);
  }

  return (
    <>
      <Form onAddUser={agregarUsuario} />
      <Tabla data={usuarios} />
    </>
  );
}

export default App
