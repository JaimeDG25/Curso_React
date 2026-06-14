import React from 'react';
import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'

function Ejercicio4() {
    const [mostrar, setMostrar] = React.useState(true);
    function Mostrar() {
        setMostrar(!mostrar)
    }
    return (
        <div>
            <button onClick={Mostrar}>
                {mostrar ? 'Ocultar' : 'Mostrar'}
            </button>
            {mostrar && <p>Este texto se puede ocultar</p>}
        </div>
    )
}
function Ejercicio5() {
    const nombres = ['Ana', 'Luis', 'Carlos', 'María'];
    return (
        <ul>
            {nombres.map((nombre, i) => (
                <li key={i}>{nombre} - {i}</li>
            ))}
        </ul>
    )
}
function Ejercicio6() {
    const [texto, setTexto] = React.useState('');
    function Capturar(even) {
        setTexto(even.target.value)
    }
    return (
        <div>
            <input
                type="text"
                value={texto}
                onChange={Capturar}
            />
            <p>Ingresaste: {texto}</p>
        </div>
    );
}


function App() {
    return (
        <>
            <h2>Ejercicios de nivel intermedio</h2>
            {Ejercicio4()}
            <Ejercicio4 />
            {Ejercicio5()}
            {Ejercicio6()}
        </>
    )
}
export default App