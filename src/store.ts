import { configureStore } from "@reduxjs/toolkit";
import themeSlice from "./features/themeSlice";
import searchCitySlice from "./features/searchCitySlice";
import weatherSlice from "./features/weatherSlice";

export const store = configureStore({
  reducer: {
    theme: themeSlice,
    search: searchCitySlice,
    weather: weatherSlice,
  },
});

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;
