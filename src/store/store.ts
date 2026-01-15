import { configureStore } from "@reduxjs/toolkit";
import { persistStore, persistReducer } from "redux-persist";
import shoppingListReducer from "../features/shoppingList/shoppingSlice";
import { reduxStorage } from "./storage";

const persistConfig = {
  key: "root",
  storage: reduxStorage,
};

const persistedReducer = persistReducer(persistConfig, shoppingListReducer);

export const store = configureStore({
  reducer: {
    shoppingList: persistedReducer,
  },
  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware({
      serializableCheck: {
        ignoredActions: ["persist/PERSIST", "persist/REHYDRATE"],
      },
    }),
});

export const persistor = persistStore(store);

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;



