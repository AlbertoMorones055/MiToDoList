// ...existing code...
import "./App.css";

// Iporting react-router-dom
import { Link } from "react-router-dom";

// Importing components
import Titulo from "./components/Titulo";
import NavBar from "./components/NavBar";
import Footer from "./components/Footer";
import LargeImage from "./components/LargeImage";
import TextBoxx from "./components/TextBoxx";
import Button from "./components/Button";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Register from "./components/Register";
import Login from "./components/Login";
import Curriculum from "./components/Curriculum";
import ToDoList from "./components/ToDoList";

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/register" element={<Register />} />
        <Route path="/login" element={<Login />} />
        <Route path="/curriculum" element={<Curriculum />} />
        <Route path="/inicio" element={<Register />} />
        <Route path="/todolist" element={<ToDoList />} />
        <Route
          path="/"
          element={
            <div className="App">
              <NavBar />
              <header className="App-header">
                <Titulo />
                <div className="image-textbox-row-button">
                  <LargeImage src="/1.avif" alt="Imagen destacada" />
                  <div className="vertical-container">
                    <TextBoxx>
                      Organiza tu día, simplifica tu vida. Tu lista de tareas
                      rápida, intuitiva y siempre contigo.
                    </TextBoxx>
                    <Link to="/login">
                      <Button />
                    </Link>
                  </div>
                </div>
              </header>
              <div className="Contenedor_functions">
                <h2 className="features-title">Características principales</h2>
                <div className="functions-row">
                  <div className="features-info">
                    <TextBoxx>Lo que puedes hacer:</TextBoxx>
                  </div>
                  <ul className="features-list">
                    <li>
                      <span className="feature-icon">📝</span> Crear y organizar
                      tu lista de tareas
                    </li>
                    <li>
                      <span className="feature-icon">✏️</span> Editar y eliminar
                      tareas fácilmente
                    </li>
                    <li>
                      <span className="feature-icon">🖼️</span> Visualizar
                      imágenes destacadas
                    </li>
                    <li>
                      <span className="feature-icon">🧭</span> Navegar entre
                      secciones con la barra superior
                    </li>
                    <li>
                      <span className="feature-icon">🔒</span> Iniciar sesión
                      para guardar tu progreso
                    </li>
                  </ul>
                </div>
              </div>
              <div className="video-section">
                <h2 className="video-title">Video Tutorial</h2>
                <div className="video-container">
                  <iframe
                    width="1500"
                    height="800"
                    src="https://www.youtube.com/embed/G0jO8kUrg-I?si=oPwzTyB7A6lMT-rz&controls=0"
                    title="YouTube video player"
                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                    allowFullScreen
                  ></iframe>
                </div>
              </div>
              <Footer />
            </div>
          }
        />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
