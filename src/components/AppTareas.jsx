import React, { useState } from "react";
import { useArray } from "../hooks/useArray";
import "./AppTareas.css";

export const AppTareas = () => {
  const [tareas, accionesTareas] = useArray([]);
  const [valorInput, setValorInput] = useState("");
  const [siguienteId, setSiguienteId] = useState(1);

  const manejarAgregarTarea = () => {
    if (valorInput.trim() === "") {
      alert("Por favor ingresa una tarea");
      return;
    }

    accionesTareas.add({
      id: siguienteId,
      title: valorInput,
      completed: false,
      createdAt: new Date().toLocaleString(),
    });

    setSiguienteId(siguienteId + 1);
    setValorInput("");
  };

  const manejarEliminarTarea = (id) => {
    accionesTareas.removeById(id);
  };

  const manejarLimpiarTodo = () => {
    if (tareas.length === 0) {
      alert("No hay tareas para eliminar");
      return;
    }

    accionesTareas.clear();
  };

  return (
    <div className="contenedor-tareas">
      <h1> Gestor de Tareas con useArray</h1>
      <div className="seccion-input">
        <input
          type="text"
          placeholder="Escribe una nueva tarea..."
          value={valorInput}
          onChange={(e) => setValorInput(e.target.value)}
          onKeyPress={(e) => e.key === "Enter" && manejarAgregarTarea()}
        />
        <button className="boton-agregar" onClick={manejarAgregarTarea}>
          Agregar
        </button>
        <button className="boton-limpiar" onClick={manejarLimpiarTodo}>
          Limpiar Todo
        </button>
      </div>
      <div className="estadisticas">
        <p>
          Total de tareas: <strong>{tareas.length}</strong>
        </p>
      </div>
      <div className="lista-tareas">
        {tareas.length === 0 ? (
          <p className="mensaje-vacio">
            No hay tareas. ¡Agrega una para comenzar!
          </p>
        ) : (
          tareas.map((tarea) => (
            <div key={tarea.id} className="elemento-tarea">
              <div className="contenido-tarea">
                <span className="id-tarea">#{tarea.id}</span>
                <span className="titulo-tarea">{tarea.title}</span>
                <span className="fecha-tarea">{tarea.createdAt}</span>
              </div>
              <button
                className="boton-eliminar"
                onClick={() => manejarEliminarTarea(tarea.id)}
              >
                ❌
              </button>
            </div>
          ))
        )}
      </div>
    </div>
  );
};
