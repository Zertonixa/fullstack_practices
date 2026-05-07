import { useSelector } from "react-redux";
import styles from "./moneyBar.module.scss";
import type { RootState } from "@shared/store/store";
import { useClicker } from "@app/providers/clickerContext";
import Coin from "@shared/icons/coin.svg?react";

interface MoneyBarProps {
  type: "Redux" | "Context";
  className?: string;
}

export const MoneyBar = ({ type, className }: MoneyBarProps) => {
  const money =
    type === "Redux"
      ? useSelector((state: RootState) => state.clicker).money
      : useClicker().money;

  return (
    <div
      className={`${type === "Redux" ? styles.redux : styles.context} ${className}`}
    >
      {money} <Coin style={{ width: "30px", height: "30px" }} />
    </div>
  );
};
