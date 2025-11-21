import { useState } from "react";

function App1({ goBack }) {
  const [task, setTask] = useState("");
  const [list, setList] = useState([]);

  const addTask = () => {
    if (task.trim() === "") return;
    setList([...list, task]);
    setTask("");
  };

  return (
    <div className="app-box">
      <h2>📒 Lista de Tareas</h2>

      <input 
        type="text" 
        value={task} 
        placeholder="Escribe una tarea..." 
        onChange={(e) => setTask(e.target.value)}
      />

      <button onClick={addTask}>Agregar</button>
      <button onClick={goBack}>Volver</button>

      <ul>
        {list.map((item, index) => (
          <li key={index}>✔ {item}</li>
        ))}
      </ul>
    </div>
  );
}

export default App1;
