import { createSlice, type PayloadAction } from "@reduxjs/toolkit";
import type { GeocodingResult } from "../types/city";

type SearchState = {
  search: string;
  city: string;
  geocodingResult: GeocodingResult | null;
};

const initialState: SearchState = {
  search: "",
  city: "",
  geocodingResult: null,
};

const searchCitySlice = createSlice({
  name: "search",
  initialState,
  reducers: {
    setSearch: (state, action: PayloadAction<string>) => {
      state.search = action.payload;
    },

    setCity: (state, action: PayloadAction<string>) => {
      state.city = action.payload;
    },

    setGeocodingResult: (state, action: PayloadAction<GeocodingResult | null>) => {
      state.geocodingResult = action.payload;
    },
  },
});
export default searchCitySlice.reducer;
export const { actions } = searchCitySlice;
