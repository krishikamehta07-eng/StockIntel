import {
  LayoutDashboard,
  BriefcaseBusiness,
  ChartCandlestick,
  Activity,
  Newspaper,
  ShieldCheck,
  History,
  Settings,
  TrendingUp,
} from "lucide-react";

const menuItems = [
  { name: "Dashboard", icon: LayoutDashboard },
  { name: "My Portfolio", icon: BriefcaseBusiness },
  { name: "Live Market", icon: ChartCandlestick },
  { name: "Trading Signals", icon: Activity },
  { name: "News Intelligence", icon: Newspaper },
  { name: "Risk Analysis", icon: ShieldCheck },
  { name: "Backtesting", icon: History },
  { name: "Settings", icon: Settings },
];

function Sidebar({ activePage, setActivePage }) {
  return (
    <aside className="w-64 min-h-screen bg-slate-900 border-r border-slate-800 p-5">

      <div className="flex items-center gap-3 mb-12">
        <TrendingUp className="text-emerald-400" size={30} />

        <h1 className="text-2xl font-bold text-white">
          Stock<span className="text-emerald-400">Intel</span>
        </h1>
      </div>

      <nav className="space-y-2">
        {menuItems.map(({ name, icon: Icon }) => (
          <button
            key={name}
            onClick={() => setActivePage(name)}
            className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg text-sm transition-colors cursor-pointer
              ${
                activePage === name
                  ? "bg-emerald-500/10 text-emerald-400"
                  : "text-slate-400 hover:bg-slate-800 hover:text-white"
              }`}
          >
            <Icon size={20} />
            <span>{name}</span>
          </button>
        ))}
      </nav>

    </aside>
  );
}

export default Sidebar;