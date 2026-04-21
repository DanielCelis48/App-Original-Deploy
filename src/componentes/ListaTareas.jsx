function ListaTareas({ tareas, setTareas }) {

  const eliminar = (index) => {
    const nuevas = tareas.filter((_, i) => i !== index);
    setTareas(nuevas);
  };

  const completar = (index) => {
    const nuevas = [...tareas];
    nuevas[index].completada = !nuevas[index].completada;
    setTareas(nuevas);
  };

  return (
    <div>
      <h2>Tareas</h2>

      {tareas.map((t, i) => (
        <div
          key={i}
          className="card"
          style={{
            textDecoration: t.completada ? "line-through" : "none"
          }}
        >
          <h3>{t.nombre}</h3>

          <p>Tipo: {t.tipo}</p>
          <p>Tiempo: {t.tiempo} horas</p>
          <p>Prioridad: {t.prioridad}</p>

          {/* 🔥 XP VISUAL */}
          <p>
            {t.tipo === "Estudio" && "+10 XP"}
            {t.tipo === "Juego" && "+5 XP"}
            {t.tipo === "Personal" && "+8 XP"}
          </p>

          <button onClick={() => completar(i)}>
            {t.completada ? "Desmarcar" : "Completar"}
          </button>

          <button onClick={() => eliminar(i)}>Eliminar</button>
        </div>
      ))}
    </div>
  );
}

export default ListaTareas;