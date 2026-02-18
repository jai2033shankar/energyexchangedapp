import { ReactNode } from "react";
import AppSidebar from "./AppSidebar";
import { useAuthStore } from "@/store/authStore";
import { Zap, Wallet, Bell } from "lucide-react";

const AppLayout = ({ children }: { children: ReactNode }) => {
  const { user } = useAuthStore();

  if (!user) return <>{children}</>;

  const roleName = user.role.charAt(0).toUpperCase() + user.role.slice(1).replace('_', ' ');

  return (
    <div className="flex min-h-screen">
      <AppSidebar />
      <div className="flex flex-1 flex-col pl-60">
        <header className="sticky top-0 z-30 flex h-14 items-center justify-between border-b border-border/50 bg-background/80 backdrop-blur-xl px-6">
          <div className="flex items-center gap-2 text-sm text-muted-foreground">
            <Zap size={14} className="text-primary" />
            <span>Energy Exchange Protocol</span>
            <span className="text-border">|</span>
            <span className="text-primary font-medium">{roleName}</span>
          </div>
          <div className="flex items-center gap-4">
            <div className="flex items-center gap-2 rounded-lg bg-muted px-3 py-1.5 text-xs">
              <span className="h-2 w-2 rounded-full bg-primary animate-pulse-glow" />
              <span className="text-muted-foreground">Mainnet</span>
            </div>
            <button className="relative p-1.5 text-muted-foreground hover:text-foreground transition-colors">
              <Bell size={16} />
              <span className="absolute -right-0.5 -top-0.5 h-2.5 w-2.5 rounded-full bg-energy-amber border-2 border-background" />
            </button>
            <button className="flex items-center gap-2 rounded-lg bg-primary/10 px-3 py-1.5 text-xs text-primary hover:bg-primary/20 transition-colors">
              <Wallet size={14} />
              {user.walletAddress ? `${user.walletAddress.substring(0, 6)}...${user.walletAddress.substring(user.walletAddress.length - 4)}` : 'Connect Wallet'}
            </button>
          </div>
        </header>
        <main className="flex-1 p-6 energy-grid-bg">{children}</main>
      </div>
    </div>
  );
};

export default AppLayout;
