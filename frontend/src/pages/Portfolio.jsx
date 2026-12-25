import { useState, useEffect } from "react";
import { Plus, Trash2 } from "lucide-react";

function Portfolio() {
  const [stock, setStock] = useState("");
  const [exchange, setExchange] = useState("NSE");
  const [quantity, setQuantity] = useState("");
  const [buyPrice, setBuyPrice] = useState("");

  // Load saved holdings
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

  // Add a new stock
  function addHolding(e) {
    e.preventDefault();

    if (
      !stock.trim() ||
      !Number.isInteger(Number(quantity)) ||
      Number(quantity) <= 0 ||
      !Number.isFinite(Number(buyPrice)) ||
      Number(buyPrice) <= 0
    ) {
      return;
    }

    const newHolding = {
      id: crypto.randomUUID(),
      stock: stock.trim(),
      exchange: exchange,
      quantity: Number(quantity),
      buyPrice: Number(buyPrice),
    };

    setHoldings((previousHoldings) => [
      ...previousHoldings,
      newHolding,
    ]);

    setStock("");
    setQuantity("");
    setBuyPrice("");
  }

  // Delete an existing holding
  function deleteHolding(id) {
    setHoldings((previousHoldings) =>
      previousHoldings.filter((holding) => holding.id !== id)
    );
  }

  const totalInvested = holdings.reduce(
    (total, holding) =>
    total + holding.quantity * holding.buyPrice,
    0
    );

  return (
    <div className="bg-slate-900 border border-slate-800 rounded-xl p-6">

      {/* Add Stock Form */}

      <h2 className="text-xl font-semibold mb-6">
        Add Stock
      </h2>

      <form
        className="grid grid-cols-1 md:grid-cols-2 gap-5"
        onSubmit={addHolding}
      >
        <div>
          <label className="block text-sm text-slate-400 mb-2">
            Stock Symbol
          </label>

          <input
            type="text"
            placeholder="e.g. RELIANCE"
            value={stock}
            onChange={(e) =>
              setStock(e.target.value.toUpperCase())
            }
            required
            className="w-full bg-slate-950 border border-slate-700 rounded-lg p-3 outline-none focus:border-emerald-400"
          />
        </div>

        <div>
          <label className="block text-sm text-slate-400 mb-2">
            Exchange
          </label>

          <select
            value={exchange}
            onChange={(e) => setExchange(e.target.value)}
            className="w-full bg-slate-950 border border-slate-700 rounded-lg p-3"
          >
            <option value="NSE">NSE</option>
            <option value="BSE">BSE</option>
          </select>
        </div>

        <div>
          <label className="block text-sm text-slate-400 mb-2">
            Quantity
          </label>

          <input
            type="number"
            placeholder="Number of shares"
            min="1"
            step="1"
            required
            value={quantity}
            onChange={(e) => setQuantity(e.target.value)}
            className="w-full bg-slate-950 border border-slate-700 rounded-lg p-3 outline-none focus:border-emerald-400"
          />
        </div>

        <div>
          <label className="block text-sm text-slate-400 mb-2">
            Average Purchase Price (₹)
          </label>

          <input
            type="number"
            placeholder="Purchase price"
            min="0.01"
            step="0.01"
            required
            value={buyPrice}
            onChange={(e) => setBuyPrice(e.target.value)}
            className="w-full bg-slate-950 border border-slate-700 rounded-lg p-3 outline-none focus:border-emerald-400"
          />
        </div>

        <button
          type="submit"
          className="md:col-span-2 flex items-center justify-center gap-2 bg-emerald-500 hover:bg-emerald-600 text-white font-semibold rounded-lg p-3 cursor-pointer"
        >
          <Plus size={20} />
          Add Holding
        </button>

      </form>

      {/* Holdings Table */}

      <div className="mt-10">

        <h2 className="text-xl font-semibold mb-5">
          Your Holdings
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">

  <div className="bg-slate-950 border border-slate-800 rounded-xl p-5">
    <p className="text-slate-400 text-sm">
      Total Invested Capital
    </p>

    <h3 className="text-2xl font-bold text-emerald-400 mt-2">
      ₹{totalInvested.toLocaleString("en-IN", {
        minimumFractionDigits: 2,
        maximumFractionDigits: 2,
      })}
    </h3>
  </div>

  <div className="bg-slate-950 border border-slate-800 rounded-xl p-5">
    <p className="text-slate-400 text-sm">
      Total Holdings
    </p>

    <h3 className="text-2xl font-bold mt-2">
      {holdings.length}
    </h3>
  </div>

</div>

        {holdings.length === 0 ? (
          <p className="text-slate-400">
            No stocks added yet.
          </p>
        ) : (
          <div className="overflow-x-auto">

            <table className="w-full text-left">

              <thead className="text-slate-400 border-b border-slate-700">
                <tr>
                  <th className="p-3">Stock</th>
                  <th className="p-3">Exchange</th>
                  <th className="p-3">Quantity</th>
                  <th className="p-3">Buy Price</th>
                  <th className="p-3">Invested Amount</th>
                  <th className="p-3">Actions</th>
                </tr>
              </thead>

              <tbody>
                {holdings.map((holding) => (
                  <tr
                    key={holding.id}
                    className="border-b border-slate-800 hover:bg-slate-800"
                  >
                    <td className="p-3 font-semibold">
                      {holding.stock}
                    </td>

                    <td className="p-3">
                      {holding.exchange}
                    </td>

                    <td className="p-3">
                      {holding.quantity}
                    </td>

                    <td className="p-3">
                      ₹{holding.buyPrice.toFixed(2)}
                    </td>

                    <td className="p-3 text-emerald-400">
                      ₹{(
                        holding.quantity * holding.buyPrice
                      ).toFixed(2)}
                    </td>

                    <td className="p-3">
                      <button
                        onClick={() =>
                          deleteHolding(holding.id)
                        }
                        title="Delete holding"
                        aria-label={`Delete ${holding.stock}`}
                        className="text-red-400 hover:text-red-300 cursor-pointer"
                      >
                        <Trash2 size={18} />
                      </button>
                    </td>

                  </tr>
                ))}
              </tbody>

            </table>

          </div>
        )}

      </div>

    </div>
  );
}

export default Portfolio;