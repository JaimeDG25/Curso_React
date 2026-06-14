import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import PokeInfo from './ejercicio2.jsx'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <PokeInfo></PokeInfo>
  </StrictMode>
)
