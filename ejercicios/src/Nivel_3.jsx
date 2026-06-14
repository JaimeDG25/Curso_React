import { useState, useEffect } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'

function Ejercicio8() {
    const [dato, setDato] = useState([]);
    useEffect(() => {
        fetch('https://pokeapi.co/api/v2/pokemon?limit=10')
            .then((res) => res.json())
            .then((json) => setDato(json.results));
    }, []);
    return (
        <ul>
            {dato.map((pokemon, index) => (
                <li key={index}>{pokemon.name}</li>
            ))}
        </ul>
    )
}

function App() {
    return (
        <>
            <h2>Ejercicios de nivel avanzado</h2>
            <Ejercicio8 />
        </>
    )
}
export default App