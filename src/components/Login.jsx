import React from "react";
import { Link, useNavigate } from "react-router-dom";

export default function Login() {
  const navigate = useNavigate();

  function handleSubmit(e) {
    e.preventDefault();
    const email = e.target.email.value;
    const password = e.target.password.value;

    const users = JSON.parse(localStorage.getItem("users") || "[]");
    const user = users.find(
      (u) => u.email === email && u.password === password
    );
    if (!user) {
      alert("USUARIO NO ENCONTRADO");
      alert("Usuario o contraseña incorrectos.");

      return;
    }
    navigate("/todolist");
  }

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
        Iniciar Sesión
      </h2>
      <div
        className="introduction"
        style={{ maxWidth: "420px", width: "100%", marginBottom: "32px" }}
      >
        <form
          className="login-form"
          style={{ display: "flex", flexDirection: "column", gap: "22px" }}
          onSubmit={handleSubmit}
        >
          <div>
            <label
              htmlFor="email"
              style={{ color: "#2daf34", fontWeight: 600 }}
            >
              Email:
            </label>
            <input
              type="email"
              id="email"
              name="email"
              required
              style={{
                width: "100%",
                padding: "10px 14px",
                borderRadius: "12px",
                border: "1.5px solid #2daf34",
                marginTop: "8px",
                fontSize: "1rem",
                background: "#181818",
                color: "#2daf34",
                fontWeight: 500,
              }}
            />
          </div>
          <div>
            <label
              htmlFor="password"
              style={{ color: "#2daf34", fontWeight: 600 }}
            >
              Contraseña:
            </label>
            <input
              type="password"
              id="password"
              name="password"
              required
              style={{
                width: "100%",
                padding: "10px 14px",
                borderRadius: "12px",
                border: "1.5px solid #2daf34",
                marginTop: "8px",
                fontSize: "1rem",
                background: "#181818",
                color: "#2daf34",
                fontWeight: 500,
              }}
            />
          </div>
          <button
            type="submit"
            style={{
              background: "#2daf34",
              color: "#fff",
              fontWeight: 700,
              fontSize: "1.1rem",
              border: "none",
              borderRadius: "16px",
              padding: "12px 32px",
              cursor: "pointer",
              boxShadow: "0 2px 8px rgba(45,175,52,0.18)",
              transition: "background 0.2s",
            }}
          >
            Entrar
          </button>
        </form>
        <div style={{ textAlign: "center", marginTop: "24px" }}>
          <span style={{ color: "#fff", fontWeight: 500, fontSize: "1rem" }}>
            ¿No tienes cuenta?
          </span>
          <Link
            to="/register"
            style={{
              color: "#2daf34",
              fontWeight: 700,
              marginLeft: "8px",
              textDecoration: "underline",
              fontSize: "1rem",
            }}
          >
            Registrarse
          </Link>
        </div>
      </div>
    </div>
  );
}
