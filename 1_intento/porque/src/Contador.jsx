import React, { useState } from "react";

// const Counter = () => {
//     const [count, setCount] = useState(0); // Estado inicial en 0
//     const decrement = () => {
//         if (count > 0) {
//             setCount(count - 1);
//         }
//     };
//     const increment = () => {
//         setCount(count + 1)
//     }
//     const reset = () =>{
//         setCount(0)
//     }
//     return (
//         <div style={{ textAlign: "center", padding: "20px" }}>
//             <h2>Contador: {count}</h2>
//             {/* <button onClick={() => setCount(count + 1)}>+</button> */}
//             {/* <button onClick={() => setCount(count > 0 ? count - 1 : 0)}>-</button> */}
//             {/* <button onClick={() => setCount(0)}>Reset</button> */}
//             <button onClick={increment}>+</button>
//             <button onClick={decrement}>-</button>
//             <button onClick={reset}>Reset</button>
//         </div>
//     );
// };


function Contadores() {
    const [contar, setCount] = useState(0); // Estado inicial en 0

    function decremento() {
        if (contar > 0) {
            setCount(contar - 1);
        } else {
            setCount(0);
        }
    }

    function incremento() {
        setCount(contar + 1);
    }

    return (
        <div style={{ textAlign: "center", padding: "20px" }}>
            <h2>Ki actual: {contar}</h2>
            <button onClick={incremento}>Aumentar ki</button>
            <button onClick={decremento}>Disminuir ki</button>
        </div>
    );
}
export default Contadores;
