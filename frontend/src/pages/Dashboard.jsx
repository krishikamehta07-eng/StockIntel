import {
  Wallet,
  TrendingUp,
  IndianRupee,
  ShieldCheck,
} from "lucide-react";

import {
  PieChart,
  Pie,
  Cell,
  Tooltip,
  ResponsiveContainer,
  Legend,
} from "recharts";

function Dashboard({ holdings = [], quotes = {} }) {

  // Total invested capital
  const totalInvested = holdings.reduce(
    (total, holding) =>
      total + holding.quantity * holding.buyPrice,
    0
  );

  // Check available market prices
  const pricedHoldings = holdings.filter((holding) => {
    const quote = quotes[`${holding.exchange}:${holding.stock}`];

    return Number.isFinite(quote?.price) && quote.price > 0;
  });

  const allPricesAvailable =
    pricedHoldings.length === holdings.length;

  // Calculate portfolio market value
  const totalMarketValue = allPricesAvailable
    ? holdings.reduce((total, holding) => {
        const quote = quotes[`${holding.exchange}:${holding.stock}`];

        return total + holding.quantity * quote.price;
      }, 0)
    : null;

  // Calculate total unrealized profit/loss
  const totalProfitLoss = totalMarketValue !== null
    ? totalMarketValue - totalInvested
    : null;

  // Calculate percentage returns
  const totalReturns =
    totalProfitLoss !== null && totalInvested > 0
      ? (totalProfitLoss / totalInvested) * 100
      : null;

  function formatCurrency(amount) {
    return Number(amount).toLocaleString("en-IN", {
      style: "currency",
      currency: "INR",
    });
  }

  // Prepare portfolio allocation
  const groupedHoldings = holdings.reduce((result, holding) => {
    const name = `${holding.stock} (${holding.exchange})`;

    result[name] =
      (result[name] || 0) +
      holding.quantity * holding.buyPrice;

    return result;
  }, Object.create(null));

  const chartData = Object.entries(groupedHoldings).map(
    ([name, value]) => ({
      name,
      value,
    })
  );

  const COLORS = [
    "#10b981",
    "#3b82f6",
    "#f59e0b",
    "#8b5cf6",
    "#ef4444",
    "#06b6d4",
    "#ec4899",
  ];

  const stats = [
    {
      title: "Portfolio Value",
      value: totalMarketValue !== null
        ? formatCurrency(totalMarketValue)
        : "N/A",
      icon: Wallet,
      color: "text-emerald-400",
    },
    {
      title: "Invested Capital",
      value: formatCurrency(totalInvested),
      icon: IndianRupee,
      color: "text-blue-400",
    },
    {
      title: "Total Returns",
      value: totalReturns !== null
        ? `${totalReturns.toFixed(2)}%`
        : "N/A",
      icon: TrendingUp,
      color: totalReturns === null
        ? "text-slate-400"
        : totalReturns >= 0
          ? "text-emerald-400"
          : "text-red-400",
    },
    {
      title: "Portfolio Health",
      value: "N/A",
      icon: ShieldCheck,
      color: "text-amber-400",
    },
  ];

  return (
    <div className="space-y-6">

      {/* Dashboard Overview Cards */}

      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-5">

        {stats.map(({ title, value, icon: Icon, color }) => (

          <div
            key={title}
            className="bg-slate-900 border border-slate-800 rounded-xl p-5"
          >

            <div className="flex items-center justify-between mb-4">

              <p className="text-sm text-slate-400">
                {title}
              </p>

              <Icon size={22} className={color} />

            </div>

            <h2 className={`text-2xl font-bold ${color}`}>
              {value}
            </h2>

          </div>

        ))}

      </div>

      {/* Total Profit/Loss */}

      <div className="bg-slate-900 border border-slate-800 rounded-xl p-6">

        <p className="text-sm text-slate-400">
          Total Unrealized Profit/Loss
        </p>

        <h2
          className={`text-3xl font-bold mt-2 ${
            totalProfitLoss === null
              ? "text-slate-400"
              : totalProfitLoss >= 0
                ? "text-emerald-400"
                : "text-red-400"
          }`}
        >
          {totalProfitLoss !== null
            ? formatCurrency(totalProfitLoss)
            : "N/A"}
        </h2>

        <p className="text-xs text-slate-400 mt-3">
          Based on latest available daily market prices.
          Excludes dividends and transaction costs.
        </p>

        {!allPricesAvailable && (
          <p className="text-sm text-amber-400 mt-3">
            Prices available for {pricedHoldings.length} of{" "}
            {holdings.length} holdings. Complete valuation is unavailable.
          </p>
        )}

      </div>

      {/* Portfolio Allocation */}

      <div className="bg-slate-900 border border-slate-800 rounded-xl p-6">

        <h2 className="text-xl font-semibold mb-2">
          Portfolio Allocation
        </h2>

        <p className="text-sm text-slate-400 mb-6">
          Distribution by invested capital
        </p>

        {chartData.length === 0 ? (

          <div className="h-80 flex items-center justify-center">
            <p className="text-slate-400">
              Add stocks to view your portfolio allocation.
            </p>
          </div>

        ) : (

          <ResponsiveContainer width="100%" height={320}>

            <PieChart>

              <Pie
                data={chartData}
                dataKey="value"
                nameKey="name"
                cx="50%"
                cy="45%"
                innerRadius={70}
                outerRadius={105}
                paddingAngle={3}
                stroke="none"
              >

                {chartData.map((entry, index) => (

                  <Cell
                    key={entry.name}
                    fill={COLORS[index % COLORS.length]}
                  />

                ))}

              </Pie>

              <Tooltip
                formatter={(value) => [
                  formatCurrency(value),
                  "Invested Capital",
                ]}
                contentStyle={{
                  backgroundColor: "#0f172a",
                  border: "1px solid #334155",
                  borderRadius: "10px",
                  color: "#ffffff",
                }}
                itemStyle={{ color: "#ffffff" }}
              />

              <Legend wrapperStyle={{ fontSize: "13px" }} />

            </PieChart>

          </ResponsiveContainer>

        )}

      </div>

    </div>
  );
}

export default Dashboard;