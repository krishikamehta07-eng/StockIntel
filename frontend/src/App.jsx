import { useState, useEffect } from "react";

import Sidebar from "./components/Sidebar";
import Dashboard from "./pages/Dashboard";
import Portfolio from "./pages/Portfolio";

import api from "./services/api";
import { getStockPrice } from "./services/stockService";

function App() {
  // Active navigation page
  const [activePage, setActivePage] = useState("Dashboard");

  // Backend connection status
  const [serverStatus, setServerStatus] = useState("Connecting...");

  // Stock market prices
  const [quotes, setQuotes] = useState({});

  // Load saved portfolio holdings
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

  // Save holdings automatically
  useEffect(() => {
    localStorage.setItem(
      "stockintel_holdings",
      JSON.stringify(holdings)
    );
  }, [holdings]);

  // Check backend connection
  useEffect(() => {
    api.get("/health")
      .then((response) => {
        if (response.data.status === "healthy") {
          setServerStatus("Connected");
        } else {
          setServerStatus("Unexpected response");
        }
      })
      .catch(() => {
        setServerStatus("Disconnected");
      });
  }, []);

  // Fetch latest available stock prices
  useEffect(() => {
    let cancelled = false;

    async function fetchPortfolioPrices() {
      const uniqueStocks = new Map();

      holdings.forEach((holding) => {
        const key = `${holding.exchange}:${holding.stock}`;

        uniqueStocks.set(key, holding);
      });

      const results = await Promise.all(
        Array.from(uniqueStocks.entries()).map(
          async ([key, holding]) => {
            try {
              const data = await getStockPrice(
                holding.stock,
                holding.exchange
              );

              return [key, data];
            } catch {
              return [key, null];
            }
          }
        )
      );

      if (!cancelled) {
        setQuotes(Object.fromEntries(results));
      }
    }

    fetchPortfolioPrices();

    return () => {
      cancelled = true;
    };
  }, [holdings]);

  return (
    <div className="flex min-h-screen bg-slate-950 text-white">

      {/* Sidebar */}

      <Sidebar
        activePage={activePage}
        setActivePage={setActivePage}
      />

      {/* Main Content */}

      <main className="flex-1 min-w-0 p-8">

        {/* Page Heading */}

        <h1 className="text-3xl font-bold">
          {activePage}
        </h1>

        <p className="text-slate-400 mt-2 mb-4">
          Welcome to StockIntel
        </p>

        {/* Backend Connection Status */}

        <div className="flex items-center gap-2 mb-8">

          <span
            className={`w-2.5 h-2.5 rounded-full ${
              serverStatus === "Connected"
                ? "bg-emerald-400"
                : serverStatus === "Connecting..."
                  ? "bg-amber-400"
                  : "bg-red-400"
            }`}
          />

          <span className="text-sm text-slate-400">
            Backend: {serverStatus}
          </span>

        </div>

        {/* Dashboard Page */}

        {activePage === "Dashboard" && (
          <Dashboard
            holdings={holdings}
            quotes={quotes}
          />
        )}

        {/* Portfolio Page */}

        {activePage === "My Portfolio" && (
          <Portfolio
            holdings={holdings}
            setHoldings={setHoldings}
            quotes={quotes}
          />
        )}

      </main>

    </div>
  );
}

export default App;