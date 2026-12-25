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

function Dashboard({ holdings = [] }) {

  // Calculate total invested capital
  const totalInvested = holdings.reduce(
    (total, holding) =>
      total + holding.quantity * holding.buyPrice,
    0
  );

  // Format currency
  function formatCurrency(amount) {
    return Number(amount).toLocaleString("en-IN", {
      style: "currency",
      currency: "INR",
    });
  }

  // Group multiple entries of the same stock
  const groupedHoldings = holdings.reduce((result, holding) => {
    const name = `${holding.stock} (${holding.exchange})`;

    result[name] =
      (result[name] || 0) +
      holding.quantity * holding.buyPrice;

    return result;
  }, Object.create(null));

  // Prepare chart data
  const chartData = Object.entries(groupedHoldings).map(
    ([name, value]) => ({
      name,
      value,
    })
  );

  // Chart colors
  const COLORS = [
    "#10b981",
    "#3b82f6",
    "#f59e0b",
    "#8b5cf6",
    "#ef4444",
    "#06b6d4",
    "#ec4899",
  ];

  // Dashboard overview cards
  const stats = [
    {
      title: "Portfolio Value",
      value: "N/A",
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
      value: "N/A",
      icon: TrendingUp,
      color: "text-emerald-400",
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

            <h2 className="text-2xl font-bold text-white">
              {value}
            </h2>

          </div>

        ))}

      </div>

      {/* Portfolio Allocation Chart */}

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
                itemStyle={{
                  color: "#ffffff",
                }}
              />

              <Legend
                wrapperStyle={{
                  fontSize: "13px",
                }}
              />

            </PieChart>

          </ResponsiveContainer>

        )}

      </div>

    </div>
  );
}

export default Dashboard;