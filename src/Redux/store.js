import { configureStore, combineReducers } from "@reduxjs/toolkit";
import { BudgetTrackerApi } from "./services/BudgetTrackerApi";
import { persistStore, persistReducer } from "redux-persist";
import storage from "redux-persist/lib/storage";
import toastReducer from "./toastSlice";
import authReducer from "./authSlice";

const rootReducer = combineReducers({
  [BudgetTrackerApi.reducerPath]: BudgetTrackerApi.reducer,
  toast: toastReducer,
  auth: authReducer,
});

const persistConfig = {
  key: "root",
  storage,
  whitelist: ["auth"],
};

const persistedReducer = persistReducer(persistConfig, rootReducer);

const store = configureStore({
  reducer: persistedReducer,
  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware({ serializableCheck: false }).concat(
      BudgetTrackerApi.middleware
    ),
});

export const persistor = persistStore(store);
export default store;
