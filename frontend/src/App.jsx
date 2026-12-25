import { useState, useEffect } from "react";
import Sidebar from "./components/Sidebar";
import Dashboard from "./pages/Dashboard";
import Portfolio from "./pages/Portfolio";

function App() {
  const [activePage, setActivePage] = useState("Dashboard");

  const [holdings, setHoldings] = useState(() => {
    try {
      const saved = JSON.parse(
        localStorage.getItem("stockintel_holdings")
      );

      return Array.isArray(saved) ? saved : [];
    } catch {
      return [];
    }
  });

  useEffect(() => {
    localStorage.setItem(
      "stockintel_holdings",
      JSON.stringify(holdings)
    );
  }, [holdings]);

  return (
    <div className="flex min-h-screen bg-slate-950 text-white">

      <Sidebar
        activePage={activePage}
        setActivePage={setActivePage}
      />

      <main className="flex-1 min-w-0 p-8">

        <h1 className="text-3xl font-bold">
          {activePage}
        </h1>

        <p className="text-slate-400 mt-2 mb-8">
          Welcome to StockIntel
        </p>

        {activePage === "Dashboard" && (
          <Dashboard holdings={holdings} />
        )}

        {activePage === "My Portfolio" && (
          <Portfolio
            holdings={holdings}
            setHoldings={setHoldings}
          />
        )}

      </main>

    </div>
  );
}

export default App;