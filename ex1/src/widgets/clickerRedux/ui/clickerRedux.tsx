import { useDispatch, useSelector } from "react-redux";
import styles from "./clickerRedux.module.scss";
import type { RootState } from "@shared/store/store";
import { click } from "@shared/store/clicker/clickerSlice";
import { useEffect, useRef } from "react";
import { useNavigate } from "react-router-dom";
import { MoneyBar } from "@entities/moneyBar/ui/moneyBar";

export const ReduxClicker = () => {
  const { moneyBuff, autoClickerLvl } = useSelector(
    (state: RootState) => state.clicker,
  );
  const dispatch = useDispatch();

  const navigate = useNavigate();

  const handleReturn = () => {
    navigate("/");
  };

  const handleClick = () => {
    dispatch(click());
  };

  const timeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    if (!autoClickerLvl) {
      if (timeoutRef.current) {
        clearTimeout(timeoutRef.current);
      }
      return;
    }

    const autoClick = () => {
      handleClick();
      timeoutRef.current = setTimeout(autoClick, 1000 - autoClickerLvl * 50);
    };

    timeoutRef.current = setTimeout(autoClick, 1000 - autoClickerLvl * 50);

    return () => {
      if (timeoutRef.current) {
        clearTimeout(timeoutRef.current);
      }
    };
  }, [moneyBuff, autoClickerLvl]);

  return (
    <div className={styles.container}>
      <button onClick={handleReturn} className={styles.containerReturn}>
        Вернуться в порт
      </button>
      <MoneyBar type="Redux" />
      <button className={styles.containerButton} onClick={handleClick}>
        Ударь по злату
      </button>
    </div>
  );
};
