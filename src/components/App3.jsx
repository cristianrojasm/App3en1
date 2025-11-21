import { useState } from "react";

function App3({ goBack }) {
  const [usd, setUsd] = useState("");
  const rate = 4000;

  return (
    <div className="app-box">
      <h2>💱 Conversor USD → COP</h2>
      <input type="number" placeholder="Dólares (USD)" onChange={(e) => setUsd(e.target.value)} />
      <h3>Resultado: {usd ? usd * rate : 0} COP</h3>
      <button onClick={goBack}>Volver</button>
    </div>
  );
}

export default App3;
