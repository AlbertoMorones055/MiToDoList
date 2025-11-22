import React from "react";
import "../styles/Navbar.css";
import { FaUser } from "react-icons/fa";
import { Link } from "react-router-dom";

export default function Navbar() {
  return (
    <nav className="navbar">
      <div className="navbar-logo">
        <img
          src={require("../assets/images/icono2.png")}
          alt="Logo"
          className="logo-icon"
        />
      </div>
      <ul className="navbar-links">
        <li>
          <a href="#inicio">Inicio</a>
        </li>
        <li>
          <a href="#servicios">App Movile</a>
        </li>
        <li>
          <Link to="/curriculum">Desarrollado Por</Link>
        </li>
      </ul>
      <Link to="/inicio">
        <button className="navbar-button">
          <FaUser className="nav-icon" />
          INICIAR SESION
        </button>
      </Link>
    </nav>
  );
}
