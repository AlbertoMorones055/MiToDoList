import React, { useState, useEffect, useRef } from "react";
import "../App.css";
import "../styles/TextBox.css";

export default function ToDoList() {
  const [tasks, setTasks] = useState(() => {
    const saved = localStorage.getItem("tasks");
    return saved ? JSON.parse(saved) : [];
  });
  const [input, setInput] = useState("");
  const [editIdx, setEditIdx] = useState(null);
  const [editValue, setEditValue] = useState("");
  const [filter, setFilter] = useState("all");
  const [sortByPriority, setSortByPriority] = useState(false);
  const [animatingIdx, setAnimatingIdx] = useState(null);
  const [animationType, setAnimationType] = useState("");
  const listRef = useRef([]);
  const PRIORITY_OPTIONS = ["Alta", "Media", "Baja"];

  useEffect(() => {
    localStorage.setItem("tasks", JSON.stringify(tasks));
  }, [tasks]);

  function isNearDue(dateStr) {
    if (!dateStr) return false;
    const due = new Date(dateStr);
    const now = new Date();
    const diff = (due - now) / (1000 * 60 * 60 * 24);
    return diff <= 2 && diff >= 0;
  }

  // Animation helpers
  function triggerAnimation(idx, type) {
    setAnimatingIdx(idx);
    setAnimationType(type);
    setTimeout(() => {
      setAnimatingIdx(null);
      setAnimationType("");
    }, 400);
  }

  const handleAdd = (e) => {
    e.preventDefault();
    if (input.trim()) {
      const priority = e.target.priority.value;
      const dueDate = e.target.dueDate.value;
      setTasks([
        ...tasks,
        { text: input.trim(), completed: false, priority, dueDate },
      ]);
      setInput("");
      e.target.priority.value = "Media";
      e.target.dueDate.value = "";
      triggerAnimation(tasks.length, "add");
    }
  };

  const handleDelete = (idx) => {
    triggerAnimation(idx, "delete");
    setTimeout(() => {
      setTasks(tasks.filter((_, i) => i !== idx));
    }, 350);
  };

  const handleEdit = (idx, value) => {
    setEditIdx(idx);
    setEditValue(value);
  };

  const handleEditSave = (idx) => {
    setTasks(tasks.map((t, i) => (i === idx ? { ...t, text: editValue } : t)));
    setEditIdx(null);
    setEditValue("");
  };

  const handleEditCancel = () => {
    setEditIdx(null);
    setEditValue("");
  };

  const handleClearCompleted = () => {
    setTasks(tasks.filter((t) => !t.completed));
  };

  const handleToggle = (idx) => {
    triggerAnimation(idx, "complete");
    setTasks(
      tasks.map((t, i) => (i === idx ? { ...t, completed: !t.completed } : t))
    );
  };

  const filteredTasks =
    filter === "all"
      ? tasks
      : filter === "completed"
      ? tasks.filter((t) => t.completed)
      : tasks.filter((t) => !t.completed);

  let displayedTasks = [...filteredTasks];
  if (sortByPriority) {
    const priorityOrder = { Alta: 0, Media: 1, Baja: 2 };
    displayedTasks.sort(
      (a, b) => priorityOrder[a.priority] - priorityOrder[b.priority]
    );
  }

  const pendingCount = tasks.filter((t) => !t.completed).length;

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
        Buenas Tardes, Que hay para hoy?{" "}
      </h2>
      <div
        className="introduction"
        style={{ maxWidth: "1500px", width: "100%", marginBottom: "20px" }}
      >
        <form
          onSubmit={handleAdd}
          style={{
            display: "flex",
            gap: "12px",
            marginBottom: "24px",
            flexWrap: "wrap",
          }}
        >
          <input
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder="Agrega una tarea..."
            style={{
              flex: 1,
              padding: "10px 14px",
              borderRadius: "12px",
              border: "1.5px solid #2daf34",
              fontSize: "1rem",
              background: "#181818",
              color: "#2daf34",
              fontWeight: 500,
            }}
          />
          <select
            name="priority"
            defaultValue="Media"
            style={{
              padding: "10px",
              borderRadius: "8px",
              border: "1px solid #2daf34",
              background: "#181818",
              color: "#2daf34",
              fontWeight: 500,
            }}
          >
            {PRIORITY_OPTIONS.map((opt) => (
              <option key={opt} value={opt}>
                {opt}
              </option>
            ))}
          </select>
          <input
            type="date"
            name="dueDate"
            style={{
              padding: "10px",
              borderRadius: "8px",
              border: "1px solid #2daf34",
              background: "#181818",
              color: "#2daf34",
              fontWeight: 500,
            }}
          />
          <button
            type="submit"
            style={{
              background: "#2daf34",
              color: "#fff",
              fontWeight: 700,
              fontSize: "1.1rem",
              border: "none",
              borderRadius: "12px",
              padding: "10px 24px",
              cursor: "pointer",
              boxShadow: "0 2px 8px rgba(45,175,52,0.18)",
              transition: "background 0.2s",
            }}
          >
            Agregar
          </button>
        </form>
        <div style={{ display: "flex", gap: "12px", marginBottom: "18px" }}>
          <button
            onClick={() => setSortByPriority((s) => !s)}
            style={{
              background: sortByPriority ? "#2daf34" : "#181818",
              color: "#fff",
              border: "none",
              borderRadius: "8px",
              padding: "6px 16px",
              cursor: "pointer",
              fontWeight: 600,
            }}
          >
            Ordenar por prioridad
          </button>
          <button
            onClick={() => setFilter("all")}
            style={{
              background: filter === "all" ? "#2daf34" : "#181818",
              color: "#fff",
              border: "none",
              borderRadius: "8px",
              padding: "6px 16px",
              cursor: "pointer",
              fontWeight: 600,
            }}
          >
            Todas
          </button>
          <button
            onClick={() => setFilter("pending")}
            style={{
              background: filter === "pending" ? "#2daf34" : "#181818",
              color: "#fff",
              border: "none",
              borderRadius: "8px",
              padding: "6px 16px",
              cursor: "pointer",
              fontWeight: 600,
            }}
          >
            Pendientes
          </button>
          <button
            onClick={() => setFilter("completed")}
            style={{
              background: filter === "completed" ? "#2daf34" : "#181818",
              color: "#fff",
              border: "none",
              borderRadius: "8px",
              padding: "6px 16px",
              cursor: "pointer",
              fontWeight: 600,
            }}
          >
            Completadas
          </button>
        </div>
        <div
          style={{ marginBottom: "18px", color: "#2daf34", fontWeight: 600 }}
        >
          Pendientes: {pendingCount}
        </div>
        <ul style={{ listStyle: "none", padding: 0 }}>
          {displayedTasks.length === 0 && (
            <li style={{ color: "#aaa", textAlign: "center" }}>
              No hay tareas en esta vista.
            </li>
          )}
          {displayedTasks.map((task, idx) => (
            <li
              key={idx}
              ref={(el) => (listRef.current[idx] = el)}
              style={{
                background: "#181818",
                color: task.completed ? "#aaa" : "#2daf34",
                border: "1px solid #2daf34",
                borderRadius: "10px",
                marginBottom: "12px",
                padding: "12px 18px",
                display: "flex",
                alignItems: "center",
                justifyContent: "space-between",
                position: "relative",
                transition: "all 0.4s cubic-bezier(.4,0,.2,1)",
                opacity:
                  animatingIdx === idx && animationType === "delete" ? 0 : 1,
                transform:
                  animatingIdx === idx && animationType === "add"
                    ? "scale(1.08)"
                    : animatingIdx === idx && animationType === "complete"
                    ? "scale(0.96)"
                    : "scale(1)",
                boxShadow:
                  animatingIdx === idx && animationType === "add"
                    ? "0 0 16px #2daf34"
                    : animatingIdx === idx && animationType === "complete"
                    ? "0 0 12px #f39c12"
                    : "none",
              }}
            >
              <div
                style={{ display: "flex", alignItems: "center", gap: "10px" }}
              >
                <input
                  type="checkbox"
                  checked={task.completed}
                  onChange={() => handleToggle(idx)}
                />
                {editIdx === idx ? (
                  <>
                    <input
                      type="text"
                      value={editValue}
                      onChange={(e) => setEditValue(e.target.value)}
                      style={{
                        padding: "6px 10px",
                        borderRadius: "8px",
                        border: "1px solid #2daf34",
                        fontSize: "1rem",
                        background: "#181818",
                        color: "#2daf34",
                        fontWeight: 500,
                      }}
                    />
                    <button
                      onClick={() => handleEditSave(idx)}
                      style={{
                        background: "#2daf34",
                        color: "#fff",
                        border: "none",
                        borderRadius: "8px",
                        padding: "6px 12px",
                        cursor: "pointer",
                        fontWeight: 600,
                        marginLeft: "6px",
                      }}
                    >
                      Guardar
                    </button>
                    <button
                      onClick={handleEditCancel}
                      style={{
                        background: "#e74c3c",
                        color: "#fff",
                        border: "none",
                        borderRadius: "8px",
                        padding: "6px 12px",
                        cursor: "pointer",
                        fontWeight: 600,
                        marginLeft: "6px",
                      }}
                    >
                      Cancelar
                    </button>
                  </>
                ) : (
                  <span
                    style={{
                      textDecoration: task.completed ? "line-through" : "none",
                    }}
                  >
                    {task.text}
                  </span>
                )}
              </div>
              <div
                style={{ display: "flex", gap: "8px", alignItems: "center" }}
              >
                <span
                  style={{
                    color: "#f39c12",
                    fontWeight: 700,
                    marginRight: "8px",
                  }}
                >
                  Prioridad: {task.priority}
                </span>
                {task.dueDate && (
                  <span
                    style={{
                      color: isNearDue(task.dueDate) ? "#e74c3c" : "#2daf34",
                      fontWeight: 700,
                      marginRight: "8px",
                    }}
                  >
                    Vence: {task.dueDate}
                    {isNearDue(task.dueDate) && (
                      <span
                        style={{
                          marginLeft: "6px",
                          color: "#e74c3c",
                          fontWeight: 700,
                        }}
                      >
                        (¡Pronto!)
                      </span>
                    )}
                  </span>
                )}
                {editIdx !== idx && (
                  <button
                    onClick={() => handleEdit(idx, task.text)}
                    style={{
                      background: "#3498db",
                      color: "#fff",
                      border: "none",
                      borderRadius: "8px",
                      padding: "6px 12px",
                      cursor: "pointer",
                      fontWeight: 600,
                    }}
                  >
                    Editar
                  </button>
                )}
                <button
                  onClick={() => handleDelete(idx)}
                  style={{
                    background: "#e74c3c",
                    color: "#fff",
                    border: "none",
                    borderRadius: "8px",
                    padding: "6px 16px",
                    cursor: "pointer",
                    fontWeight: 600,
                  }}
                >
                  Eliminar
                </button>
              </div>
            </li>
          ))}
        </ul>
        <button
          onClick={handleClearCompleted}
          style={{
            background: "#e74c3c",
            color: "#fff",
            border: "none",
            borderRadius: "8px",
            padding: "8px 20px",
            cursor: "pointer",
            fontWeight: 700,
            marginTop: "18px",
          }}
        >
          Eliminar todas las completadas
        </button>
      </div>
    </div>
  );
}
