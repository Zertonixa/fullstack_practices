import { Link } from "react-router-dom";
import styles from "./notFound.module.scss";

export const NotFound = () => {
  return (
    <div className={styles.container}>
      <span className={styles.containerTitle}>Здѣсь нѣсть ничесо́же, дру́же</span>
      <Link className={styles.containerButton} to={"/"}>
        Възвратъ въ га́вань
      </Link>
    </div>
  );
};
