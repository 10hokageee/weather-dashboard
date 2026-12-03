import { createSlice, type PayloadAction } from "@reduxjs/toolkit";
import type { WeatherResponse } from "../types/weather";

type WeatherState = {
  weather: WeatherResponse | null;
};

const initialState: WeatherState = {
  weather: null,
};

const weatherSlice = createSlice({
  name: "weather",
  initialState,
  reducers: {
    setWeather: (state, action: PayloadAction<WeatherResponse | null>) => {
      state.weather = action.payload;
    },
  },
});

export default weatherSlice.reducer;
export const { actions } = weatherSlice;
