import { createSlice, type PayloadAction } from "@reduxjs/toolkit";

const themeSlice = createSlice({
  name: "theme",
  initialState: false,
  reducers: {
    setTheme: (_, action: PayloadAction<boolean>) => {
      return action.payload;
    },
  },
});

export default themeSlice.reducer;
export const { actions } = themeSlice;
