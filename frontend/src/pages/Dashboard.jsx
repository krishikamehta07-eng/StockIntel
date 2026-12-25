import {
  Wallet,
  TrendingUp,
  IndianRupee,
  ShieldCheck,
} from "lucide-react";

const stats = [
  {
    title: "Portfolio Value",
    value: "₹0.00",
    icon: Wallet,
    color: "text-emerald-400",
  },
  {
    title: "Invested Capital",
    value: "₹0.00",
    icon: IndianRupee,
    color: "text-blue-400",
  },
  {
    title: "Total Returns",
    value: "0.00%",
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

function Dashboard() {
  return (
    <div>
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
    </div>
  );
}

export default Dashboard;