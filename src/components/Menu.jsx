function Menu({ onSelect }) {
  return (
    <div className="menu">
      <h1>🌟 Aplicación Principal</h1>
      <button onClick={() => onSelect(1)}>📒 Ir a To-Do List</button>
      <button onClick={() => onSelect(2)}>🧮 Ir a Calculadora</button>
      <button onClick={() => onSelect(3)}>💱 Conversor de Moneda</button>
    </div>
  );
}

export default Menu;
