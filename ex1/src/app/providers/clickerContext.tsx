import {
  createContext,
  useContext,
  useMemo,
  useState,
  type ReactNode,
} from "react";

interface ContextProps {
  children: ReactNode;
}

interface ClickerContextValue {
  money: number;
  moneyBuff: number;
  autoClicker: number;
  setMoney: React.Dispatch<React.SetStateAction<number>>;
  setMoneyBuff: React.Dispatch<React.SetStateAction<number>>;
  setAutoClicker: React.Dispatch<React.SetStateAction<number>>;
}

export const ClickerContext = createContext<ClickerContextValue | null>(null);

export const ClickerProvider = ({ children }: ContextProps) => {
  const [money, setMoney] = useState(0);
  const [moneyBuff, setMoneyBuff] = useState(1);
  const [autoClicker, setAutoClicker] = useState(0);

  const value = useMemo(
    () => ({
      money,
      moneyBuff,
      autoClicker,
      setMoney,
      setMoneyBuff,
      setAutoClicker,
    }),
    [money, moneyBuff, autoClicker],
  );

  return (
    <ClickerContext.Provider value={value}>{children}</ClickerContext.Provider>
  );
};

export function useClicker() {
  const ctx = useContext(ClickerContext);
  if (!ctx) throw new Error("useClicker must be used within ClickerProvider");
  return ctx;
}
