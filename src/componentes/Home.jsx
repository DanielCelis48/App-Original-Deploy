import { useState, useEffect } from "react";
import Formulario from "./Formulario";
import ListaTareas from "./ListaTareas";
import Barra from "./Barra";

function Home() {
  const [tareas, setTareas] = useState([]);
  const [busqueda, setBusqueda] = useState("");
  const [filtro, setFiltro] = useState("Todas");

  // cargar datos
  useEffect(() => {
    const data = localStorage.getItem("tareas");
    if (data) setTareas(JSON.parse(data));
  }, []);

  // guardar datos
  useEffect(() => {
    localStorage.setItem("tareas", JSON.stringify(tareas));
  }, [tareas]);

  // calcular XP
  const calcularXP = () => {
    let xp = 0;

    tareas.forEach(t => {
      if (t.completada) {
        if (t.tipo === "Estudio") xp += 10;
        if (t.tipo === "Juego") xp += 5;
        if (t.tipo === "Personal") xp += 8;
      }
    });

    return xp;
  };

  const xp = calcularXP();

  // nombres de nivel
  const nombreNivel = () => {
    if (xp < 50) return "Novato";
    if (xp < 120) return "Avanzado";
    return "Experto";
  };

  // progreso
  const completadas = tareas.filter(t => t.completada).length;
  const total = tareas.length;
  const progreso = total === 0 ? 0 : Math.round((completadas / total) * 100);

  // buscador + filtro
  const filtradas = tareas
    .filter(t =>
      t.nombre.toLowerCase().includes(busqueda.toLowerCase())
    )
    .filter(t => (filtro === "Todas" ? true : t.tipo === filtro));

  return (
    <div className="container">
      <Barra />

      <h1>XP Planner</h1>

      <p style={{ textAlign: "center", opacity: 0.7 }}>
        Convierte tus tareas en experiencia y sube de nivel 🚀
      </p>

      {/* STATS PRO */}
      <div className="stats">
        <p>XP: {xp} pts</p>
        <p>Nivel: {nombreNivel()}</p>
        <p>Progreso: {progreso}%</p>
      </div>

      {/* BARRA PROGRESO */}
      <div className="progreso">
        <div
          className="progreso-barra"
          style={{ width: `${progreso}%` }}
        ></div>
      </div>

      {/* BUSCADOR */}
      <input
        className="input"
        placeholder="Buscar tarea..."
        onChange={(e) => setBusqueda(e.target.value)}
      />

      {/* FILTROS */}
      <div className="filtros">
        <button onClick={() => setFiltro("Todas")}>Todas</button>
        <button onClick={() => setFiltro("Estudio")}>Estudio</button>
        <button onClick={() => setFiltro("Juego")}>Juego</button>
        <button onClick={() => setFiltro("Personal")}>Personal</button>
      </div>

      <Formulario tareas={tareas} setTareas={setTareas} />

      <ListaTareas tareas={filtradas} setTareas={setTareas} />
    </div>
  );
}

export default Home;