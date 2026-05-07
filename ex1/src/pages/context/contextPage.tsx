import { ContextClicker } from "@widgets/clickerContext/ui/clickerContext";
import styles from "./contextPage.module.scss";
import { ContextShop } from "@widgets/contextShop/ui/contextShop";

export const ContextPage = () => {
  return (
    <div className={styles.container}>
      <ContextClicker />
      <ContextShop />
    </div>
  );
};
