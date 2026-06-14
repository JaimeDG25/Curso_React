import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'

function Ejercicio1() {
    return <h3>Ejercicio 1: Hola Mundo desde React</h3>
}
function Ejercicio2({ nombre }) {
    return <h3>Ejercicio 2: Hola, {nombre}</h3>
}
function Ejercicio3(){
    const [contador, setContador] = useState(0);
    function incrementar(){
        setContador(contador+1)
    }
    function decrementar(){
        if (contador<=0){
            setContador(contador=0)
        }else{
            setContador(contador-1)
        }
    }
    return(
        <div>
            <h3>Ejercicio 3: Tu ki es de: {contador}</h3>
            <button onClick={incrementar}>Aumentar</button>
            <button onClick={decrementar}>Disminuir</button>
        </div>
    )
}

function App() {
    return (
        <>
            <h2>Ejercicios de nivel principiante</h2>
            {Ejercicio1()}
            <Ejercicio2 nombre="Carlos (forma 1)" />
            {Ejercicio2({nombre:"Carloncho (forma 2)"})}
            {Ejercicio3()}
            
        </>
    )
}
export default App