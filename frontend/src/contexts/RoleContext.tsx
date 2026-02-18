import React, { createContext, useContext, useState, ReactNode } from "react";

export type UserRole = "prosumer" | "consumer" | "producer" | "gridoperator" | "regulator" | "trader";

interface RoleContextType {
  role: UserRole | null;
  setRole: (role: UserRole | null) => void;
  roleName: string;
}

const roleNames: Record<UserRole, string> = {
  prosumer: "Prosumer",
  consumer: "Consumer",
  producer: "Producer",
  gridoperator: "Grid Operator",
  regulator: "Regulator",
  trader: "Trader",
};

const RoleContext = createContext<RoleContextType | undefined>(undefined);

export const RoleProvider = ({ children }: { children: ReactNode }) => {
  const [role, setRole] = useState<UserRole | null>(null);

  return (
    <RoleContext.Provider
      value={{
        role,
        setRole,
        roleName: role ? roleNames[role] : "",
      }}
    >
      {children}
    </RoleContext.Provider>
  );
};

export const useRole = () => {
  const context = useContext(RoleContext);
  if (!context) throw new Error("useRole must be used within RoleProvider");
  return context;
};
