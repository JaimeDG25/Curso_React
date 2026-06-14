import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import Excersie from './Excersie.jsx'
import Excersie1 from './Excersie1.jsx'



createRoot(document.getElementById('root')).render(
  <StrictMode>
    <Excersie hola="nombre" nome="a" name="Jairo" age={21} city="Lima">
    </Excersie>
    <Excersie1></Excersie1>
    <App></App>
  </StrictMode>,
)
