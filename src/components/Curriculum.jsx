import React from "react";
import "../App.css";
import "../styles/TextBox.css";

export default function Curriculum() {
  return (
    <div
      style={{
        background: "#282c34",
        minHeight: "100vh",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        fontFamily: "Segoe UI, Roboto, Arial, sans-serif",
        color: "white",
      }}
    >
      <h2
        style={{
          color: "#2daf34",
          fontSize: "2.2rem",
          fontWeight: 700,
          letterSpacing: "2px",
          marginBottom: "32px",
          marginTop: "-32px",
          textShadow: "0 2px 8px rgba(45,175,52,0.18)",
        }}
      >
        Desarrollado por
      </h2>
      <img
        src={require("../assets/images/perfil.jpg")}
        alt="Foto perfil"
        style={{
          width: "180px",
          height: "180px",
          borderRadius: "50%",
          objectFit: "cover",
          marginBottom: "32px",
          boxShadow:
            "0 8px 32px rgba(45, 175, 52, 0.18), 0 2px 8px rgba(0, 0, 0, 0.1)",
          border: "4px solid #2daf34",
        }}
      />
      <div
        className="introduction"
        style={{
          maxWidth: "600px",
          width: "100%",
          marginBottom: "32px",
          textAlign: "left",
        }}
      >
        <h3 style={{ color: "#2daf34", marginBottom: "16px" }}>
          Alberto Alejandro Morones Arevalo
        </h3>
        <p style={{ color: "white", fontSize: "1.1rem", marginBottom: "12px" }}>
          Estudiante en desarrollo en Software | Desarrollador Frontend &
          Backend
        </p>
        <p style={{ color: "white", fontSize: "1rem", marginBottom: "12px" }}>
          Email: alejandroultron05@gmail.com
        </p>
        <p style={{ color: "white", fontSize: "1rem", marginBottom: "12px" }}>
          Teléfono: +52 3317459728
        </p>
        <p style={{ color: "white", fontSize: "1rem", marginBottom: "12px" }}>
          Experiencia: Tecnico en computacion, becario en desarrollo web.
        </p>
        <p style={{ color: "white", fontSize: "1rem", marginBottom: "12px" }}>
          Habilidades: JavaScript, React, Node.js, GitHub, Git, SQL, CSS, HTML,
          Phyton, FireBase.
        </p>
        <p style={{ color: "white", fontSize: "1rem", marginBottom: "12px" }}>
          LinkedIn:{" "}
          <a
            href="https://www.linkedin.com/in/alberto-alejandro-morones-arevalo-4644b3280/"
            style={{ color: "#2daf34" }}
          >
            MAS INFO AQUI
          </a>
        </p>
      </div>
    </div>
  );
}
