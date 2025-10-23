import React, { useState, useEffect } from "react";
import "../index.css";

const Dashboard = () => {
  const [patients, setPatients] = useState([]);
  const [name, setName] = useState("");
  const [age, setAge] = useState("");
  const [phone, setPhone] = useState("");
  const [treatment, setTreatment] = useState("");
  const [date, setDate] = useState("");
  const [time, setTime] = useState("");
  const [error, setError] = useState("");
  const [activeUser, setActiveUser] = useState(null);

  useEffect(() => {
    const user = JSON.parse(localStorage.getItem("activeUser"));
    const storedPatients = JSON.parse(localStorage.getItem("patients")) || [];
    if (user) setActiveUser(user);
    setPatients(storedPatients);
  }, []);

  useEffect(() => {
    localStorage.setItem("patients", JSON.stringify(patients));
  }, [patients]);

  const handleAddPatient = (e) => {
    e.preventDefault();
    setError("");

    // Validar fecha y hora
    const today = new Date();
    const selectedDateTime = new Date(`${date}T${time}`);

    if (!date || !time) {
      setError("Por favor selecciona una fecha y hora para la cita.");
      return;
    }

    if (selectedDateTime < today) {
      setError("No puedes agendar una cita en una fecha u hora pasada.");
      return;
    }

    // Validar cita duplicada (misma fecha y hora)
    const duplicate = patients.some(
      (p) => p.date === date && p.time === time
    );
    if (duplicate) {
      setError("Ya existe una cita agendada en ese horario.");
      return;
    }

    const newPatient = {
      id: Date.now(),
      name,
      age,
      phone,
      treatment,
      date,
      time,
    };

    setPatients([...patients, newPatient]);
    setName("");
    setAge("");
    setPhone("");
    setTreatment("");
    setDate("");
    setTime("");
  };

  const handleDeletePatient = (id) => {
    const updatedList = patients.filter((p) => p.id !== id);
    setPatients(updatedList);
  };

  const handleLogout = () => {
    localStorage.removeItem("activeUser");
    window.location.href = "/";
  };

  return (
    <div className="dashboard">
      <header>
        <h1>Agenda Dental</h1>
        <button
          onClick={handleLogout}
          style={{
            background: "var(--color-secondary)",
            color: "white",
            border: "none",
            padding: "0.5rem 1rem",
            borderRadius: "8px",
            cursor: "pointer",
          }}
        >
          Cerrar sesión
        </button>
      </header>

      <h2>
        Bienvenido{activeUser ? `, Dr(a). ${activeUser.name}` : ""} 👩‍⚕️🦷
      </h2>

      <section style={{ marginTop: "2rem" }}>
        <h3 style={{ color: "var(--color-primary)" }}>
          Registrar nueva cita dental
        </h3>
        <form
          onSubmit={handleAddPatient}
          style={{
            display: "flex",
            flexDirection: "column",
            gap: "0.8rem",
            marginTop: "1rem",
          }}
        >
          <input
            type="text"
            placeholder="Nombre del paciente"
            value={name}
            onChange={(e) => setName(e.target.value)}
            required
          />
          <input
            type="number"
            placeholder="Edad del paciente"
            value={age}
            onChange={(e) => setAge(e.target.value)}
            required
          />
          <input
            type="tel"
            placeholder="Teléfono del paciente"
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
            required
          />
          <input
            type="text"
            placeholder="Tratamiento o motivo de la visita"
            value={treatment}
            onChange={(e) => setTreatment(e.target.value)}
            required
          />
          <input
            type="date"
            value={date}
            onChange={(e) => setDate(e.target.value)}
            required
          />
          <input
            type="time"
            value={time}
            onChange={(e) => setTime(e.target.value)}
            required
          />

          {error && (
            <p style={{ color: "red", fontSize: "0.9rem", marginTop: "-0.3rem" }}>
              {error}
            </p>
          )}

          <button type="submit">Guardar cita</button>
        </form>
      </section>

      <section style={{ marginTop: "2rem" }}>
        <h3 style={{ color: "var(--color-primary)" }}>Citas programadas</h3>

        {patients.length === 0 ? (
  <p style={{ marginTop: "1rem" }}>
    No hay citas dentales registradas.
  </p>
) : (
  patients.map((p) => (
    <div className="patient-card" key={p.id}>
      <h3>{p.name}</h3>
      <p>
        <strong>Edad:</strong> {p.age}
      </p>
      <p>
        <strong>Teléfono:</strong> {p.phone ? p.phone : "No registrado"}
      </p>
      <p>
        <strong>Tratamiento:</strong> {p.treatment}
      </p>
      <p>
        <strong>Fecha:</strong> {p.date}
      </p>
      <p>
        <strong>Hora:</strong> {p.time}
      </p>
      <button
        onClick={() => handleDeletePatient(p.id)}
        style={{
          background: "red",
          color: "white",
          border: "none",
          padding: "0.5rem 1rem",
          borderRadius: "8px",
          cursor: "pointer",
          marginTop: "0.5rem",
        }}
      >
        Eliminar cita
      </button>
    </div>
  ))
)}
      </section>
    </div>
  );
};

export default Dashboard;
