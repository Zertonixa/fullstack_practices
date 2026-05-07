import { useClicker } from "@app/providers/clickerContext";
import styles from "./clickerContext.module.scss";
import { useEffect, useRef } from "react";
import { useNavigate } from "react-router-dom";
import { MoneyBar } from "@entities/moneyBar/ui/moneyBar";

export const ContextClicker = () => {
  const { setMoney, moneyBuff, autoClicker } = useClicker();

  const navigate = useNavigate();

  const handleReturn = () => {
    navigate("/");
  };

  const handleClick = () => {
    setMoney((c) => c + moneyBuff);
  };

  const timeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    if (!autoClicker) {
      if (timeoutRef.current) clearTimeout(timeoutRef.current);
      return;
    }

    const tick = () => {
      setMoney((prev) => prev + moneyBuff);
      timeoutRef.current = setTimeout(tick, 1000 - autoClicker * 50);
    };

    timeoutRef.current = setTimeout(tick, 1000 - autoClicker * 50);

    return () => {
      if (timeoutRef.current) clearTimeout(timeoutRef.current);
    };
  }, [autoClicker, moneyBuff, setMoney]);

  return (
    <div className={styles.container}>
      <button
        onClick={handleReturn}
        className={styles.containerReturn}
        type="button"
      >
        Возвратиться в гавань
      </button>

      <MoneyBar type="Context" />

      <button
        className={styles.containerButton}
        onClick={handleClick}
        type="button"
      >
        Коснись солида
      </button>
    </div>
  );
};
