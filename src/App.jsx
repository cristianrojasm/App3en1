import { useState } from "react";
import "./App.css";
import Menu from "./components/Menu.jsx";
import App1 from "./components/App1.jsx";
import App2 from "./components/App2.jsx";
import App3 from "./components/App3.jsx";


function App() {
  const [activeApp, setActiveApp] = useState(0);

  const goBack = () => setActiveApp(0);

  return (
    <div className="container">
      {activeApp === 0 && <Menu onSelect={setActiveApp} />}
      {activeApp === 1 && <App1 goBack={goBack} />}
      {activeApp === 2 && <App2 goBack={goBack} />}
      {activeApp === 3 && <App3 goBack={goBack} />}
    </div>
  );
}

import './App.css';

const FloatingBackground = () => {
  const dots = Array.from({ length: 12 });

  return (
    
    <div className="background-dots">
      {dots.map((_, i) => (
        <div key={i} className="dot" />
      ))}
    </div>
  );
};

export default App;

