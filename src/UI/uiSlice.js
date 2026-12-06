import { createSlice } from "@reduxjs/toolkit"

const uiSlice = createSlice({
  name: "ui",
  initialState: { theme: "light" },
  reducers: {
    themeToggled(state) {
      state.theme = state.theme === "dark" ? "light" : "dark"
    },
  },
})

export const { themeToggled } = uiSlice.actions
export const selectTheme = (s) => s.ui.theme
export default uiSlice.reducer