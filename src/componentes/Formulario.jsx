import { useState } from "react";

function Formulario({ tareas, setTareas }) {
  const [nombre, setNombre] = useState("");
  const [tipo, setTipo] = useState("Estudio");
  const [tiempo, setTiempo] = useState("");
  const [prioridad, setPrioridad] = useState("Media");

  const agregarTarea = () => {
    if (!nombre || !tiempo) return;

    const nueva = {
      nombre,
      tipo,
      tiempo,
      prioridad,
      completada: false
    };

    setTareas([...tareas, nueva]);
    setNombre("");
    setTiempo("");
  };

  return (
    <div className="formulario">
      <h2>Agregar tarea</h2>

      <input
        value={nombre}
        onChange={(e) => setNombre(e.target.value)}
        placeholder="Nombre"
      />

      <select onChange={(e) => setTipo(e.target.value)}>
        <option>Estudio</option>
        <option>Juego</option>
        <option>Personal</option>
      </select>

      <input
        type="number"
        value={tiempo}
        onChange={(e) => setTiempo(e.target.value)}
        placeholder="Horas"
      />

      <select onChange={(e) => setPrioridad(e.target.value)}>
        <option>Alta</option>
        <option>Media</option>
        <option>Baja</option>
      </select>

      <button onClick={agregarTarea}>Agregar</button>
    </div>
  );
}

export default Formulario;