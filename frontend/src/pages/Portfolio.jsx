import { useState } from "react";
import { Plus, Trash2, Pencil, X } from "lucide-react";

function Portfolio({ holdings, setHoldings }) {

  // Form states
  const [stock, setStock] = useState("");
  const [exchange, setExchange] = useState("NSE");
  const [quantity, setQuantity] = useState("");
  const [buyPrice, setBuyPrice] = useState("");
  const [editingId, setEditingId] = useState(null);

  // Reset the form
  function resetForm() {
    setEditingId(null);
    setStock("");
    setExchange("NSE");
    setQuantity("");
    setBuyPrice("");
  }

  // Add or update a holding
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

    const holdingData = {
      stock: stock.trim(),
      exchange: exchange,
      quantity: Number(quantity),
      buyPrice: Number(buyPrice),
    };

    if (editingId !== null) {

      // Update existing holding
      setHoldings((previousHoldings) =>
        previousHoldings.map((holding) =>
          holding.id === editingId
            ? { ...holding, ...holdingData }
            : holding
        )
      );

    } else {

      // Add new holding
      const newHolding = {
        id: crypto.randomUUID(),
        ...holdingData,
      };

      setHoldings((previousHoldings) => [
        ...previousHoldings,
        newHolding,
      ]);
    }

    resetForm();
  }

  // Delete holding
  function deleteHolding(id) {
    setHoldings((previousHoldings) =>
      previousHoldings.filter(
        (holding) => holding.id !== id
      )
    );

    if (editingId === id) {
      resetForm();
    }
  }

  // Edit holding
  function editHolding(holding) {
    setEditingId(holding.id);
    setStock(holding.stock);
    setExchange(holding.exchange);
    setQuantity(String(holding.quantity));
    setBuyPrice(String(holding.buyPrice));
  }

  // Calculate total invested capital
  const totalInvested = holdings.reduce(
    (total, holding) =>
      total + holding.quantity * holding.buyPrice,
    0
  );

  // Format currency
  function formatCurrency(amount) {
    return amount.toLocaleString("en-IN", {
      style: "currency",
      currency: "INR",
    });
  }

  return (
    <div className="space-y-6">

      {/* Portfolio Summary */}

      <div className="grid grid-cols-1 md:grid-cols-2 gap-5">

        <div className="bg-slate-900 border border-slate-800 rounded-xl p-5">

          <p className="text-slate-400 text-sm">
            Total Invested Capital
          </p>

          <h3 className="text-2xl font-bold text-emerald-400 mt-2">
            {formatCurrency(totalInvested)}
          </h3>

        </div>

        <div className="bg-slate-900 border border-slate-800 rounded-xl p-5">

          <p className="text-slate-400 text-sm">
            Total Holdings
          </p>

          <h3 className="text-2xl font-bold mt-2">
            {holdings.length}
          </h3>

        </div>

      </div>

      {/* Add or Edit Stock Form */}

      <div className="bg-slate-900 border border-slate-800 rounded-xl p-6">

        <h2 className="text-xl font-semibold mb-6">
          {editingId !== null ? "Edit Holding" : "Add Stock"}
        </h2>

        <form
          className="grid grid-cols-1 md:grid-cols-2 gap-5"
          onSubmit={addHolding}
        >

          {/* Stock Symbol */}

          <div>
            <label
              htmlFor="stock"
              className="block text-sm text-slate-400 mb-2"
            >
              Stock Symbol
            </label>

            <input
              id="stock"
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

          {/* Exchange */}

          <div>
            <label
              htmlFor="exchange"
              className="block text-sm text-slate-400 mb-2"
            >
              Exchange
            </label>

            <select
              id="exchange"
              value={exchange}
              onChange={(e) => setExchange(e.target.value)}
              className="w-full bg-slate-950 border border-slate-700 rounded-lg p-3"
            >
              <option value="NSE">NSE</option>
              <option value="BSE">BSE</option>
            </select>
          </div>

          {/* Quantity */}

          <div>
            <label
              htmlFor="quantity"
              className="block text-sm text-slate-400 mb-2"
            >
              Quantity
            </label>

            <input
              id="quantity"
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

          {/* Purchase Price */}

          <div>
            <label
              htmlFor="buyPrice"
              className="block text-sm text-slate-400 mb-2"
            >
              Average Purchase Price (₹)
            </label>

            <input
              id="buyPrice"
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

          {/* Form Buttons */}

          <div className="md:col-span-2 flex gap-3">

            <button
              type="submit"
              className="flex-1 flex items-center justify-center gap-2 bg-emerald-500 hover:bg-emerald-600 text-white font-semibold rounded-lg p-3 cursor-pointer"
            >
              {editingId !== null ? (
                <Pencil size={20} />
              ) : (
                <Plus size={20} />
              )}

              {editingId !== null
                ? "Update Holding"
                : "Add Holding"}
            </button>

            {editingId !== null && (
              <button
                type="button"
                onClick={resetForm}
                className="flex items-center justify-center gap-2 bg-slate-700 hover:bg-slate-600 rounded-lg px-5 cursor-pointer"
              >
                <X size={18} />
                Cancel
              </button>
            )}

          </div>

        </form>

      </div>

      {/* Holdings Table */}

      <div className="bg-slate-900 border border-slate-800 rounded-xl p-6">

        <h2 className="text-xl font-semibold mb-5">
          Your Holdings
        </h2>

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
                    className="border-b border-slate-800 hover:bg-slate-800 transition-colors"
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
                      {formatCurrency(holding.buyPrice)}
                    </td>

                    <td className="p-3 text-emerald-400">
                      {formatCurrency(
                        holding.quantity * holding.buyPrice
                      )}
                    </td>

                    <td className="p-3">

                      <div className="flex items-center gap-4">

                        <button
                          onClick={() => editHolding(holding)}
                          title="Edit holding"
                          aria-label={`Edit ${holding.stock}`}
                          className="text-blue-400 hover:text-blue-300 cursor-pointer"
                        >
                          <Pencil size={18} />
                        </button>

                        <button
                          onClick={() => deleteHolding(holding.id)}
                          title="Delete holding"
                          aria-label={`Delete ${holding.stock}`}
                          className="text-red-400 hover:text-red-300 cursor-pointer"
                        >
                          <Trash2 size={18} />
                        </button>

                      </div>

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