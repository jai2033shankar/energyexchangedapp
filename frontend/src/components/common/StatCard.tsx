import { ReactNode } from "react";
import { cn } from "@/lib/utils";

interface StatCardProps {
  title: string;
  value: string;
  change?: string;
  changeType?: "positive" | "negative" | "neutral";
  icon: ReactNode;
  glowClass?: string;
}

const StatCard = ({ title, value, change, changeType = "neutral", icon, glowClass = "glow-green" }: StatCardProps) => (
  <div className={cn("glass-card p-5", glowClass)}>
    <div className="flex items-start justify-between">
      <div>
        <p className="text-xs text-muted-foreground uppercase tracking-wider">{title}</p>
        <p className="mt-2 text-2xl font-bold text-foreground">{value}</p>
        {change && (
          <p className={cn(
            "mt-1 text-xs font-medium",
            changeType === "positive" && "text-energy-green",
            changeType === "negative" && "text-energy-red",
            changeType === "neutral" && "text-muted-foreground"
          )}>
            {change}
          </p>
        )}
      </div>
      <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary/10 text-primary">
        {icon}
      </div>
    </div>
  </div>
);

export default StatCard;
