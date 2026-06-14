import React, { useState } from "react";

const LoginForm = () => {
    // Estado para manejar los valores del formulario
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [error, setError] = useState("");

    // Función para validar el formato del email
    const validarEmail = (email) => {
        const regex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        return regex.test(email);
    };

    // Función para manejar el envío del formulario
    const validacion = (e) => {
        e.preventDefault();
        if (!email && password) {
            setError("El email es obligatorio.");
            return;
        }
        if (email && !password) {
            setError("La contraseña es obligatorio.");
            return;
        }
        if (!email || !password) {
            setError("El email y la contraseña son obligatorios.");
            return;
        }
        if (!validarEmail(email)) {
            setError("El formato del email no es válido.");
            return;
        }
        setError("");
        alert("Inicio de sesión exitoso");
    };

    return (
        <div style={{ textAlign: "center", padding: "20px" }}>
            <h2>Iniciar Sesión</h2>
            <form onSubmit={validacion}>
                <input
                    type="email"
                    placeholder="Correo electrónico"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    style={{ display: "block", margin: "10px auto", padding: "5px", width: "80%", maxWidth: "300px" }}
                />
                <input
                    type="password"
                    placeholder="Contraseña"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    style={{ display: "block", margin: "10px auto", padding: "5px", width: "80%", maxWidth: "300px" }}
                />
                <button type="submit" style={{ padding: "10px 20px", cursor: "pointer" }}>Iniciar Sesión</button>
                {error && <p style={{ color: "red" }}>{error}</p>}
            </form>
        </div>
    );
};

export default LoginForm;
