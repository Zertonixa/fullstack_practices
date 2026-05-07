import { createSlice, type PayloadAction } from "@reduxjs/toolkit";

interface ClickerState {
  money: number;
  moneyBuff: number;
  autoClickerLvl: number;
}

const initState: ClickerState = {
  money: 0,
  moneyBuff: 1,
  autoClickerLvl: 0,
};

const clickerSlice = createSlice({
  name: "clicker",
  initialState: initState,
  reducers: {
    click(state) {
      state.money += state.moneyBuff;
    },
    buyLvl(state, action: PayloadAction<number>) {
      const price = action.payload;
      if (state.money >= price) {
        state.money -= price;
        state.moneyBuff += 1;
      }
    },
    buyAuto(state, action: PayloadAction<number>) {
      const price = action.payload;
      if (state.money >= price && state.autoClickerLvl < 10) {
        state.money -= price;
        state.autoClickerLvl += 1;
      }
    },
    spendMoney(state, action: PayloadAction<number>) {
      state.money -= action.payload;
    },
  },
});

export const { click, buyLvl, buyAuto, spendMoney } = clickerSlice.actions;
export default clickerSlice.reducer;
