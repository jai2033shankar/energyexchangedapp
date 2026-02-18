import { useNavigate, useLocation } from "react-router-dom";
import { useAuthStore } from "@/store/authStore";
import { cn } from "@/lib/utils";
import {
  Zap, LayoutDashboard, ArrowLeftRight, Leaf, BarChart3,
  ShoppingCart, Receipt, Lightbulb, Factory, Globe, Settings,
  Activity, AlertTriangle, Shield, FileText,
  CandlestickChart, PieChart, LogOut,
} from "lucide-react";

type NavItem = { label: string; path: string; icon: React.ReactNode };

const navItems: Record<string, NavItem[]> = {
  prosumer: [
    { label: "Dashboard", path: "/prosumer", icon: <LayoutDashboard size={18} /> },
    { label: "Trading", path: "/prosumer/trading", icon: <ArrowLeftRight size={18} /> },
    { label: "DER Management", path: "/prosumer/ders", icon: <Zap size={18} /> },
    { label: "Carbon Footprint", path: "/prosumer/carbon", icon: <Leaf size={18} /> },
    { label: "Analytics", path: "/prosumer/analytics", icon: <BarChart3 size={18} /> },
  ],
  consumer: [
    { label: "Dashboard", path: "/consumer", icon: <LayoutDashboard size={18} /> },
    { label: "Marketplace", path: "/consumer/marketplace", icon: <ShoppingCart size={18} /> },
    { label: "Billing", path: "/consumer/billing", icon: <Receipt size={18} /> },
    { label: "Optimization", path: "/consumer/optimization", icon: <Lightbulb size={18} /> },
  ],
  producer: [
    { label: "Dashboard", path: "/producer", icon: <LayoutDashboard size={18} /> },
    { label: "Wholesale", path: "/producer/wholesale", icon: <ArrowLeftRight size={18} /> },
    { label: "Grid Integration", path: "/producer/grid", icon: <Globe size={18} /> },
    { label: "Assets", path: "/producer/assets", icon: <Factory size={18} /> },
  ],
  grid_operator: [
    { label: "Dashboard", path: "/grid-operator", icon: <LayoutDashboard size={18} /> },
    { label: "Load Balancing", path: "/grid-operator/load", icon: <Activity size={18} /> },
    { label: "Outages", path: "/grid-operator/outages", icon: <AlertTriangle size={18} /> },
    { label: "Demand Response", path: "/grid-operator/demand", icon: <Zap size={18} /> },
  ],
  regulator: [
    { label: "Dashboard", path: "/regulator", icon: <LayoutDashboard size={18} /> },
    { label: "Surveillance", path: "/regulator/surveillance", icon: <Shield size={18} /> },
    { label: "Compliance", path: "/regulator/compliance", icon: <FileText size={18} /> },
    { label: "Reports", path: "/regulator/reports", icon: <BarChart3 size={18} /> },
  ],
  trader: [
    { label: "Dashboard", path: "/trader", icon: <LayoutDashboard size={18} /> },
    { label: "Exchange", path: "/trader/exchange", icon: <CandlestickChart size={18} /> },
    { label: "Portfolio", path: "/trader/portfolio", icon: <PieChart size={18} /> },
    { label: "Analytics", path: "/trader/analytics", icon: <BarChart3 size={18} /> },
  ],
};

const AppSidebar = () => {
  const { user, logout } = useAuthStore();
  const navigate = useNavigate();
  const location = useLocation();

  if (!user || !user.role) return null;

  // Handle potential role mismatch or default to empty
  const items = navItems[user.role] || [];
  const roleName = user.role.charAt(0).toUpperCase() + user.role.slice(1).replace('_', ' ');

  return (
    <aside className="fixed left-0 top-0 z-40 flex h-screen w-60 flex-col border-r border-border/50 bg-sidebar">
      {/* Logo */}
      <div className="flex items-center gap-2 border-b border-border/50 px-6 py-5">
        <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-primary/20">
          <Zap size={18} className="text-primary" />
        </div>
        <div>
          <h2 className="text-sm font-bold text-foreground">EnergyX</h2>
          <p className="text-xs text-muted-foreground">{roleName}</p>
        </div>
      </div>

      {/* Nav Items */}
      <nav className="flex-1 space-y-1 px-3 py-6">
        {items.map((item) => {
          const active = location.pathname === item.path;
          return (
            <button
              key={item.path}
              onClick={() => navigate(item.path)}
              className={cn(
                "flex w-full items-center gap-3 rounded-lg px-3 py-2.5 text-sm transition-all",
                active
                  ? "bg-primary/10 text-primary glow-green font-medium"
                  : "text-muted-foreground hover:bg-muted hover:text-foreground"
              )}
            >
              {item.icon}
              {item.label}
            </button>
          );
        })}
      </nav>

      {/* Footer Actions */}
      <div className="border-t border-border/50 p-4 space-y-2">
        <button
          onClick={() => navigate("/settings")}
          className="flex w-full items-center gap-3 rounded-lg px-3 py-2.5 text-sm text-muted-foreground hover:bg-muted hover:text-foreground transition-all"
        >
          <Settings size={18} />
          Settings
        </button>
        <button
          onClick={() => { logout(); navigate("/login"); }}
          className="flex w-full items-center gap-3 rounded-lg px-3 py-2.5 text-sm text-muted-foreground hover:bg-destructive/10 hover:text-destructive transition-all"
        >
          <LogOut size={18} />
          Sign Out
        </button>
      </div>
    </aside>
  );
};

export default AppSidebar;
