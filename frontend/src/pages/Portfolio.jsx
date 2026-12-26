import { useState } from "react";
import { Plus, Trash2, Pencil, X } from "lucide-react";
import { getStockPrice } from "../services/stockService";

function Portfolio({ holdings, setHoldings, quotes = {} }) {

  // Form states
  const [stock, setStock] = useState("");
  const [exchange, setExchange] = useState("NSE");
  const [quantity, setQuantity] = useState("");
  const [buyPrice, setBuyPrice] = useState("");
  const [editingId, setEditingId] = useState(null);

  // Validation states
  const [isChecking, setIsChecking] = useState(false);
  const [formError, setFormError] = useState("");

  const inputStyle =
    "w-full bg-slate-950 border border-slate-700 rounded-lg p-3 outline-none focus:border-emerald-400 disabled:opacity-50";

  // Reset form
  function resetForm() {
    setEditingId(null);
    setStock("");
    setExchange("NSE");
    setQuantity("");
    setBuyPrice("");
    setFormError("");
  }

  // Add or update holding
  async function addHolding(e) {
    e.preventDefault();

    if (isChecking) return;

    setFormError("");

    if (
      !stock.trim() ||
      !Number.isInteger(Number(quantity)) ||
      Number(quantity) <= 0 ||
      !Number.isFinite(Number(buyPrice)) ||
      Number(buyPrice) <= 0
    ) {
      setFormError("Please enter valid stock details.");
      return;
    }

    const holdingData = {
      stock: stock.trim().toUpperCase(),
      exchange,
      quantity: Number(quantity),
      buyPrice: Number(buyPrice),
    };

    const existingHolding = holdings.find(
      (holding) => holding.id === editingId
    );

    const needsValidation =
      !existingHolding ||
      existingHolding.stock !== holdingData.stock ||
      existingHolding.exchange !== holdingData.exchange;

    setIsChecking(true);

    try {

      // Validate stock using backend
      if (needsValidation) {
        const quote = await getStockPrice(
          holdingData.stock,
          holdingData.exchange
        );

        if (
          !Number.isFinite(quote?.price) ||
          quote.price <= 0
        ) {
          setFormError("No valid market price found.");
          return;
        }
      }

      // Update existing holding
      if (editingId !== null) {
        setHoldings((previous) =>
          previous.map((holding) =>
            holding.id === editingId
              ? { ...holding, ...holdingData }
              : holding
          )
        );
      } else {

        // Add new holding
        setHoldings((previous) => [
          ...previous,
          {
            id: crypto.randomUUID(),
            ...holdingData,
          },
        ]);
      }

      resetForm();

    } catch (error) {

      if (error.response?.status === 404) {
        setFormError(
          "No market data found. Check the stock symbol and exchange."
        );
      } else if (error.response?.status === 400) {
        setFormError(
          "Invalid stock symbol or exchange format."
        );
      } else {
        setFormError(
          "Market data is temporarily unavailable. Please try again."
        );
      }

    } finally {
      setIsChecking(false);
    }
  }

  // Delete holding
  function deleteHolding(id) {
    setHoldings((previous) =>
      previous.filter((holding) => holding.id !== id)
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
    setFormError("");
  }

  // Currency formatting
  function formatCurrency(amount) {
    return Number(amount).toLocaleString("en-IN", {
      style: "currency",
      currency: "INR",
    });
  }

  // Calculate total invested capital
  const totalInvested = holdings.reduce(
    (total, holding) =>
      total + holding.quantity * holding.buyPrice,
    0
  );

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
          onSubmit={addHolding}
          className="grid grid-cols-1 md:grid-cols-2 gap-5"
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
              disabled={isChecking}
              required
              className={inputStyle}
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
              disabled={isChecking}
              className={inputStyle}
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
              disabled={isChecking}
              className={inputStyle}
            />

          </div>

          {/* Buy Price */}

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
              disabled={isChecking}
              className={inputStyle}
            />

          </div>

          {/* Form Buttons */}

          <div className="md:col-span-2 flex gap-3">

            <button
              type="submit"
              disabled={isChecking}
              className="flex-1 flex items-center justify-center gap-2 bg-emerald-500 hover:bg-emerald-600 text-white font-semibold rounded-lg p-3 cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed"
            >

              {editingId !== null
                ? <Pencil size={20} />
                : <Plus size={20} />
              }

              {isChecking
                ? "Verifying stock..."
                : editingId !== null
                  ? "Update Holding"
                  : "Add Holding"
              }

            </button>

            {editingId !== null && (

              <button
                type="button"
                onClick={resetForm}
                disabled={isChecking}
                className="flex items-center gap-2 bg-slate-700 hover:bg-slate-600 rounded-lg px-5 cursor-pointer disabled:opacity-50"
              >
                <X size={18} />
                Cancel
              </button>

            )}

          </div>

          {/* Validation Error */}

          {formError && (

            <p
              role="alert"
              className="md:col-span-2 text-red-400 bg-red-500/10 rounded-lg p-3 text-sm"
            >
              {formError}
            </p>

          )}

        </form>

      </div>

      {/* Holdings Table */}

      <div className="bg-slate-900 border border-slate-800 rounded-xl p-6">

        <h2 className="text-xl font-semibold mb-2">
          Your Holdings
        </h2>

        <p className="text-sm text-slate-400 mb-6">
          Latest available daily market prices from Yahoo Finance.
        </p>

        {holdings.length === 0 ? (

          <p className="text-slate-400">
            No stocks added yet.
          </p>

        ) : (

          <div className="overflow-x-auto">

            <table className="w-full text-left whitespace-nowrap">

              <thead className="text-slate-400 border-b border-slate-700">

                <tr>
                  <th className="p-3">Stock</th>
                  <th className="p-3">Qty</th>
                  <th className="p-3">Buy Price</th>
                  <th className="p-3">Latest Price</th>
                  <th className="p-3">Invested</th>
                  <th className="p-3">Market Value</th>
                  <th className="p-3">Profit/Loss</th>
                  <th className="p-3">Returns</th>
                  <th className="p-3">Actions</th>
                </tr>

              </thead>

              <tbody>

                {holdings.map((holding) => {

                  const key =
                    `${holding.exchange}:${holding.stock}`;

                  const quote = quotes[key];

                  const hasPrice =
                    Number.isFinite(quote?.price) &&
                    quote.price > 0;

                  const invested =
                    holding.quantity * holding.buyPrice;

                  const marketValue = hasPrice
                    ? holding.quantity * quote.price
                    : null;

                  const profitLoss = hasPrice
                    ? marketValue - invested
                    : null;

                  const returns = hasPrice && invested > 0
                    ? (profitLoss / invested) * 100
                    : null;

                  const profitColor =
                    profitLoss === null
                      ? "text-slate-400"
                      : profitLoss >= 0
                        ? "text-emerald-400"
                        : "text-red-400";

                  return (

                    <tr
                      key={holding.id}
                      className="border-b border-slate-800 hover:bg-slate-800 transition-colors"
                    >

                      {/* Stock */}

                      <td className="p-3">

                        <p className="font-semibold">
                          {holding.stock}
                        </p>

                        <p className="text-xs text-slate-400">
                          {holding.exchange}
                        </p>

                      </td>

                      {/* Quantity */}

                      <td className="p-3">
                        {holding.quantity}
                      </td>

                      {/* Purchase Price */}

                      <td className="p-3">
                        {formatCurrency(holding.buyPrice)}
                      </td>

                      {/* Latest Market Price */}

                      <td className="p-3">

                        {hasPrice
                          ? formatCurrency(quote.price)
                          : quote === undefined
                            ? "Loading..."
                            : "N/A"
                        }

                        {hasPrice && (

                          <p className="text-xs text-slate-400">
                            {quote.trading_date}
                          </p>

                        )}

                      </td>

                      {/* Invested Amount */}

                      <td className="p-3">
                        {formatCurrency(invested)}
                      </td>

                      {/* Market Value */}

                      <td className="p-3">

                        {hasPrice
                          ? formatCurrency(marketValue)
                          : "N/A"
                        }

                      </td>

                      {/* Profit or Loss */}

                      <td className={`p-3 font-medium ${profitColor}`}>

                        {profitLoss !== null
                          ? formatCurrency(profitLoss)
                          : "N/A"
                        }

                      </td>

                      {/* Returns */}

                      <td className={`p-3 font-medium ${profitColor}`}>

                        {returns !== null
                          ? `${returns.toFixed(2)}%`
                          : "N/A"
                        }

                      </td>

                      {/* Actions */}

                      <td className="p-3">

                        <div className="flex items-center gap-4">

                          <button
                            onClick={() => editHolding(holding)}
                            title="Edit holding"
                            aria-label={`Edit ${holding.stock}`}
                            disabled={isChecking}
                            className="text-blue-400 hover:text-blue-300 cursor-pointer disabled:opacity-50"
                          >
                            <Pencil size={18} />
                          </button>

                          <button
                            onClick={() => deleteHolding(holding.id)}
                            title="Delete holding"
                            aria-label={`Delete ${holding.stock}`}
                            disabled={isChecking}
                            className="text-red-400 hover:text-red-300 cursor-pointer disabled:opacity-50"
                          >
                            <Trash2 size={18} />
                          </button>

                        </div>

                      </td>

                    </tr>

                  );
                })}

              </tbody>

            </table>

          </div>

        )}

      </div>

    </div>
  );
}

export default Portfolio;