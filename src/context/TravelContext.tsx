import React, { createContext, useState } from "react";

interface Destination {
  id: number;
  name: string;
  price: number;
  rating?: number;
}

interface TravelContextType {
  plan: Destination[];
  addDestination: (d: Destination) => void;
  removeDestination: (id: number) => void;
  totalBudget: number;
}

export const TravelContext = createContext<TravelContextType | null>(null);

export const TravelProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [plan, setPlan] = useState<Destination[]>([]);

  const addDestination = (d: Destination) => setPlan([...plan, d]);
  const removeDestination = (id: number) => setPlan(plan.filter(p => p.id !== id));
  const totalBudget = plan.reduce((sum, d) => sum + d.price, 0);

  return (
    <TravelContext.Provider value={{ plan, addDestination, removeDestination, totalBudget }}>
      {children}
    </TravelContext.Provider>
  );
};
