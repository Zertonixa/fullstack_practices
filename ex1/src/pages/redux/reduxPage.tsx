import { ReduxClicker } from "@widgets/clickerRedux/ui/clickerRedux";
import styles from "./reduxPage.module.scss";
import { ReduxShop } from "@widgets/reduxShop/ui/reduxShop";

export const ReduxPage = () => {
  return (
    <div className={styles.container}>
      <ReduxClicker />
      <ReduxShop />
    </div>
  );
};
