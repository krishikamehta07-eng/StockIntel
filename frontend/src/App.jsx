import { useState } from "react";
import Sidebar from "./components/Sidebar";

function App() {
  const [activePage, setActivePage] = useState("Dashboard");

  return (
    <div className="flex min-h-screen bg-slate-950 text-white">

      <Sidebar
        activePage={activePage}
        setActivePage={setActivePage}
      />

      <main className="flex-1 p-8">
        <h1 className="text-3xl font-bold">
          {activePage}
        </h1>

        <p className="text-slate-400 mt-2">
          Welcome to StockIntel
        </p>
      </main>

    </div>
  );
}

export default App;