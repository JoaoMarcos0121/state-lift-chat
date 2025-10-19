import "./App.css";
import { useState } from "react";
import SeuNome from "./components/SeuNome";
import Saudacao from "./components/Saudacao";

function App() {
  const [nome, setNome] = useState("");
  return (
    <div className="App">
      <h1>State Lift</h1>
      <SeuNome setNome={setNome}/>
      <Saudacao nome={nome}/>
      {nome && (
        <p><strong>{nome}</strong>: Sim! estou bem! obrigado por perguntar!</p>
      )}
    </div>
  );
}

export default App;
