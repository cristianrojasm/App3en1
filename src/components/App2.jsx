import { useState } from "react";

function App2({ goBack }) {
  const [num1, setNum1] = useState("");
  const [num2, setNum2] = useState("");
  const [result, setResult] = useState(null);

  return (
    <div className="app-box">
      <h2>🧮 Calculadora</h2>

      <input type="number" placeholder="Número 1" onChange={(e) => setNum1(+e.target.value)} />
      <input type="number" placeholder="Número 2" onChange={(e) => setNum2(+e.target.value)} />

      <button onClick={() => setResult(num1 + num2)}>➕ Sumar</button>
      <button onClick={goBack}>Volver</button>

      {result !== null && <h3>Resultado: {result}</h3>}
    </div>
  );
}

export default App2;
