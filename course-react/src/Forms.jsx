import { useState } from "react";


function FormA() {

    const [formData, setFormData] = useState({
        nombre: "",
        dni: "",
        password: ""
    });

    const [submittedData, setSubmittedData] = useState(null);

    function handleChange(e) {
        const { name, value } = e.target;
        setFormData({
        ...formData,
        [name]: value
        });
    }

    function handleSubmit(e) {
        e.preventDefault();
        onAddUser(formData);
        if (formData.nombre.length < 3) {
        alert("El nombre es muy corto");
        return;
        }
        if (formData.dni.length !== 8) {
        alert("El DNI debe tener 8 dígitos");
        return;
        }
        setSubmittedData(formData);
    }

    return (
        <>
        <form onSubmit={handleSubmit}>
            <input
            type="text"
            name="nombre"
            placeholder="Nombre"
            value={formData.nombre}
            onChange={handleChange}
            />
            <input
            type="text"
            name="dni"
            placeholder="DNI"
            value={formData.dni}
            onChange={handleChange}
            />
            <input
            type="password"
            name="password"
            placeholder="Contraseña"
            value={formData.password}
            onChange={handleChange}
            />
            <button type="submit">Enviar</button>
        </form>
        {submittedData && (
            <div>
            <h4>Nombre: {submittedData.nombre}</h4>
            <h4>DNI: {submittedData.dni}</h4>
            <h4>Password: {submittedData.password}</h4>
            </div>
        )}
        </>
    );
}

function Form({ onAddUser }) {
    const [formData, setFormData] = useState({
        nombreSchema: "",
        dniSchema: "",
        passwordSchema: ""
    });

    function handleChange(e) {
        const { name, value } = e.target;

        setFormData({
        ...formData,
        [name]: value
        });
    }

    async function handleSubmit(e) {
    e.preventDefault();
        try {
            const response = await fetch("http://localhost:8000/usuarios", {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify(formData)
            });

            const data = await response.json();

            console.log("Respuesta del servidor:", data);

            onAddUser(formData);

            setFormData({
            nombreSchema: "",
            dniSchema: "",
            passwordSchema: ""
            });

        } catch (error) {
            console.error("Error:", error);
        }
    }

    return (
        <form onSubmit={handleSubmit}>
        <input name="nombreSchema" value={formData.nombreSchema} onChange={handleChange} placeholder="Nombre" />
        <input name="dniSchema" value={formData.dniSchema} onChange={handleChange} placeholder="DNI" />
        <input type="password" name="passwordSchema" value={formData.passwordSchema} onChange={handleChange} placeholder="Password" />
        <button type="submit">Enviar</button>
        </form>
    );
}

export default Form;