import React, { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import "../index.css";

const Register = () => {
  const navigate = useNavigate();
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  const handleRegister = (e) => {
    e.preventDefault();

    // Obtener usuarios actuales o lista vacía
    const users = JSON.parse(localStorage.getItem("users")) || [];

    // Verificar si el correo ya existe
    const userExists = users.some((u) => u.email === email);
    if (userExists) {
      setError("El correo ya está registrado");
      setSuccess("");
      return;
    }

    // Crear nuevo usuario
    const newUser = { name, email, password };
    users.push(newUser);

    // Guardar en localStorage
    localStorage.setItem("users", JSON.stringify(users));

    // Limpiar formulario
    setName("");
    setEmail("");
    setPassword("");
    setError("");
    setSuccess("Registro exitoso. Redirigiendo...");

    // Redirigir al login después de 1.5 s
    setTimeout(() => navigate("/"), 1500);
  };

  return (
    <div className="auth-container">
      <h2>Registro</h2>
      <form onSubmit={handleRegister}>
        <input
          type="text"
          placeholder="Nombre completo"
          value={name}
          onChange={(e) => setName(e.target.value)}
          required
        />

        <input
          type="email"
          placeholder="Correo electrónico"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          required
        />

        <input
          type="password"
          placeholder="Contraseña"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          required
        />

        {error && <p style={{ color: "red", fontSize: "0.9rem" }}>{error}</p>}
        {success && (
          <p style={{ color: "green", fontSize: "0.9rem" }}>{success}</p>
        )}

        <button type="submit">Registrar</button>

        <p style={{ textAlign: "center", marginTop: "1rem" }}>
          ¿Ya tienes cuenta?{" "}
          <Link to="/" style={{ color: "var(--color-primary)" }}>
            Inicia sesión aquí
          </Link>
        </p>
      </form>
    </div>
  );
};

export default Register;
