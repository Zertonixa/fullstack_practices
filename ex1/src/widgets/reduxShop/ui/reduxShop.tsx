import type { RootState } from "@shared/store/store";
import styles from "./reduxShop.module.scss";
import { buyAuto, buyLvl } from "@shared/store/clicker/clickerSlice";
import Coin from "@shared/icons/coin.svg?react";
import { useDispatch, useSelector } from "react-redux";

export const ReduxShop = () => {
  const { money, moneyBuff, autoClickerLvl } = useSelector(
    (state: RootState) => state.clicker,
  );

  const dispatch = useDispatch();

  const handleBuyLvl = () => {
    if (money - 10 >= 0) {
      dispatch(buyLvl(10));
    } else alert("Недостаточно грошей");
  };

  const handleBuyAuto = () => {
    if (money - 20 >= 0 && autoClickerLvl < 10) {
      dispatch(buyAuto(20));
    } else if (autoClickerLvl >= 10) alert("Автожмяк максимального уровня");
    else alert("Недостаточно грошей");
  };

  const shop = [
    {
      name: "Уровень Жмяка",
      func: handleBuyLvl,
      price: 10,
      lvl: moneyBuff,
      description: "Каждый жмяк приносит боле",
    },
    {
      name: "Саможмяк",
      func: handleBuyAuto,
      price: 20,
      lvl: autoClickerLvl,
      description: "Жмякает без рук, да с норовом",
      maxLvl: 10,
    },
  ];

  return (
    <div className={styles.container}>
      <div className={styles.containerHeader}>
        <div className={styles.containerHeaderText}>
          ТОРЖИЩЕ ЗАМОРСКОЕ
          <span className={styles.containerHeaderTextTitle}>Базар Ридукса</span>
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
              <span
                className={styles.containerShopItemInfoTitle}
              >{`${product.lvl} ${product.maxLvl ? `/${product.maxLvl}` : ""}`}</span>
              Цена{" "}
              <span
                className={styles.containerShopItemInfoTitle}
              >{`${product.price} грошей`}</span>
            </div>
            <button
              className={styles.containerShopItemInfoButton}
              onClick={product.func}
              type="button"
            >
              {`${product.price}`}
              <Coin style={{ width: "30px", height: "30px" }} />
            </button>
          </div>
        ))}
      </div>
    </div>
  );
};
