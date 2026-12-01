import "./App.css";
import { useState } from "react";
import Home from "./components/Home.tsx";
import Download from "./components/Download.tsx";
import Pris from "./components/Pris.tsx";
import Teach from "./components/Teach.tsx";

function App() {
  const [page, setPage] = useState("home");

  return (
    <>
      <div className={"head"}>
        <header>
          <span className="brand">VAVILON API</span>
          <nav>
            <button
              className={page === "home" ? "clicked" : "click"}
              onClick={() => setPage("home")}
            >
              На главную
            </button>
            <button
              className={page === "download" ? "clicked" : "click"}
              onClick={() => setPage("download")}
            >
              Установить
            </button>
            <button
              className={page === "pris" ? "clicked" : "click"}
              onClick={() => setPage("pris")}
            >
              Презентация
            </button>
            <button
              className={page === "teach" ? "clicked" : "click"}
              onClick={() => setPage("teach")}
            >
              Обучающая информация
            </button>
          </nav>
        </header>
      </div>

      <div className={"content"}>
        {page === "home" && <Home />}
        {page === "download" && <Download />}
        {page === "pris" && <Pris />}
        {page === "teach" && <Teach />}
      </div>
    </>
  );
}

export default App;