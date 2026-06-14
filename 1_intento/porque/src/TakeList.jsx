import React, { useState } from "react";

function TaskList () {
    // Lista de tareas predefinidas
    const tareas = ["Hacer la compra", "Estudiar React", "Ir al gimnasio", "Llamar a mamá", "Leer un libro"];
    // Estado para manejar el texto del filtro
    const [texto_inicial, darFilterText] = useState("");

    function superfiltro(tarea) {
        return tarea.toLowerCase().includes(texto_inicial.toLowerCase());
    }
    const tareasFiltradas = tareas.filter(superfiltro);
    function manejarCambio(e) {
        darFilterText(e.target.value);
    }
    return (
        <div style={{ textAlign: "center", padding: "20px" }}>
            <h2>Lista de Tareas</h2>
            
            <input
                type="text"
                placeholder="Filtrar tareas..."
                value={texto_inicial}
                onChange={manejarCambio}
                style={{ padding: "5px", width: "80%", maxWidth: "300px" }}
            />
            <input type="text" onChange={() => console.log("El valor cambió")} />
            {/* Mostrar tareas filtradas o mensaje de "No hay coincidencias" */}
            <ul style={{ listStyle: "none", padding: 0 }}>
                {tareasFiltradas.length > 0 ? (
                    tareasFiltradas.map((tarea, index) => <li key={index}>{tarea}</li>)
                ) : (
                    <p>No hay coincidencias</p>
                )}
            </ul>
        </div>
    );
};

export default TaskList;
