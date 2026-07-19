import { configureStore } from "@reduxjs/toolkit";
import billsReducer from "../features/bills/billsSlice";
import cartReducer from "../features/cart/cartSlice";
import productsReducer from "../features/products/productsSlice";
import settingsReducer from "../features/settings/settingsSlice";
import uiReducer from "../features/ui/uiSlice";
import historyReducer from "../features/history/historySlice";
import dashboardReducer from "../features/dashboard/dashboardSlice";

export const store = configureStore({
  reducer: {
    bills: billsReducer,
    cart: cartReducer,
    products: productsReducer,
    settings: settingsReducer,
    ui: uiReducer,
    history: historyReducer,
    dashboard: dashboardReducer,
  },
});

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;
