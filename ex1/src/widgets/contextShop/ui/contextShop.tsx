import { useClicker } from "@app/providers/clickerContext";
import styles from "./contextShop.module.scss";
import Coin from "@shared/icons/coin.svg?react";

export const ContextShop = () => {
  const {
    money,
    moneyBuff,
    setMoney,
    setMoneyBuff,
    autoClicker,
    setAutoClicker,
  } = useClicker();

  const buyLvl = (price: number) => {
    if (money - price >= 0) {
      setMoney((m) => m - price);
      setMoneyBuff((b) => b + 1);
    } else alert("Солидов недостает, благородный!");
  };

  const buyAuto = (price: number) => {
    if (money - price >= 0 && autoClicker < 10) {
      setMoney((m) => m - price);
      setAutoClicker((b) => b + 1);
    } else if (autoClicker >= 10)
      alert("Саможмяк достиг предела мастерства (X).");
    else alert("Солидов недостает, благородный!");
  };

  const shop = [
    {
      name: "Уровень Жмяка",
      func: buyLvl,
      price: 10,
      lvl: moneyBuff,
      description: "Усилит жмяк — и прибыток возрастет.",
    },
    {
      name: "Саможмяк",
      func: buyAuto,
      price: 20,
      lvl: autoClicker,
      description: "Жмет сам, словно механизм при дворце.",
      maxLvl: 10,
    },
  ];

  return (
    <div className={styles.container}>
      <div className={styles.containerHeader}>
        <div className={styles.containerHeaderText}>
          АГОРА ВИЗАНТИЙСКАЯ
          <span className={styles.containerHeaderTextTitle}>
            Базар Контекста
          </span>
        </div>

        <span className={styles.containerHeaderMoney}>
          Казна:{" "}
          <span className={styles.containerHeaderMoneySelf}>{money}</span>
        </span>
      </div>

      <div className={styles.containerShop}>
        {shop.map((product) => (
          <div key={product.name} className={styles.containerShopItem}>
            <span className={styles.containerShopItemTitle}>
              {product.name}
            </span>

            <span className={styles.containerShopItemDescription}>
              {product.description}
            </span>

            <div className={styles.containerShopItemInfo}>
              Уровень{" "}
              <span className={styles.containerShopItemInfoTitle}>
                {`${product.lvl}${product.maxLvl ? `/${product.maxLvl}` : ""}`}
              </span>
              Цена{" "}
              <span className={styles.containerShopItemInfoTitle}>
                {`${product.price} солидов`}
              </span>
            </div>

            <button
              className={styles.containerShopItemInfoButton}
              onClick={() => product.func(product.price)}
              type="button"
            >
              {product.price}
              <Coin style={{ width: "30px", height: "30px" }} />
            </button>
          </div>
        ))}
      </div>
    </div>
  );
};
