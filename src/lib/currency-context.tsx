import { createContext, useCallback, useContext, useEffect, useState, type ReactNode } from "react";
import { currencies, formatPrice, type Currency } from "./currency";

const STORAGE_KEY = "lejiona-currency";

interface CurrencyState {
  currency: Currency;
  setCurrency: (c: Currency) => void;
  format: (amountKES: number) => string;
}

const CurrencyContext = createContext<CurrencyState | null>(null);

export function CurrencyProvider({ children }: { children: ReactNode }) {
  const [currency, setCurrencyState] = useState<Currency>("KES");

  useEffect(() => {
    const saved = window.localStorage.getItem(STORAGE_KEY) as Currency | null;
    if (saved && currencies.includes(saved)) setCurrencyState(saved);
  }, []);

  const setCurrency = useCallback((c: Currency) => {
    setCurrencyState(c);
    window.localStorage.setItem(STORAGE_KEY, c);
  }, []);

  const format = useCallback((amountKES: number) => formatPrice(amountKES, currency), [currency]);

  return (
    <CurrencyContext.Provider value={{ currency, setCurrency, format }}>
      {children}
    </CurrencyContext.Provider>
  );
}

export function useCurrency() {
  const ctx = useContext(CurrencyContext);
  if (!ctx) throw new Error("useCurrency must be used inside CurrencyProvider");
  return ctx;
}
