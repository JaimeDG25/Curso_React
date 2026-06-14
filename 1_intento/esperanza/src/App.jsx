import React from 'react'
import './App.css'
import { Twitter } from './Twitter'

export function App(){
    //const alumno1={isFollowing: true, username:'alumnoONE'}
    return(
        <section className='App'>
            <Twitter 
                username="midudev" 
                name="EL MEJOR GUITARRERO"
            />
            <Twitter 
                username="elonmusk" 
                name="EL mas grande millonario"
            />
            <Twitter  
                
            />
            <Twitter  
                children="esta es una primerea forma"
                username="celephon" 
                name="Toma tu nokia"
            />
            <Twitter  username="amoxicilina" name="Paracetamol">
                Este hijo es un children
            </Twitter>
            {/* <Twitter  {... alumno1}>
                HITLER HUMALA
            </Twitter> */}
        </section>
    )
}