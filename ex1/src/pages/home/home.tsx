import styles from "./home.module.scss";
import { Link } from "react-router-dom";

export const Home = () => {
  return (
    <div className={styles.container}>
      <Link
        to={"context"}
        className={`${styles.containerButton} ${styles.containerButtonContext}`}
      >
        ВИЗАНТИЙСКАЯ АГОРА
      </Link>

      <Link
        to={"redux"}
        className={`${styles.containerButton} ${styles.containerButtonRedux}`}
      >
        СЛАВЯНСКОЕ ТОРЖИЩЕ
      </Link>
    </div>
  );
};
