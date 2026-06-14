import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import Principiante from './Nivel_1.jsx'
import Intermedio from './Nivel_2.jsx'
import Avanzado from './Nivel_3.jsx'

const Funcion = ({ texto }) => {
  return (
    <h3>Este es el texto de la funcion {texto}</h3>
  )
}
const root = createRoot(document.getElementById('root'));
root.render(
  <StrictMode>
    <h1>Texto desde stric modes: listados</h1>
    <hr />
    <Principiante></Principiante>
    <Intermedio></Intermedio>
    <Avanzado></Avanzado>
    <hr />
    {Funcion({ texto: 'primera forma' })}
    <Funcion texto="segunda forma"></Funcion>
    <App />
  </StrictMode>,
)
