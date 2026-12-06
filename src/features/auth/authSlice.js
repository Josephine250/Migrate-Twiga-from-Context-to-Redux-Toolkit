import { createSlice } from "@reduxjs/toolkit"

const authSlice = createSlice({
  name: "auth",
  initialState: { user: null },
  reducers: {
    loggedIn(state, action) {
      state.user = action.payload
    },
    loggedOut(state) {
      state.user = null
    },
  },
})

export const { loggedIn, loggedOut } = authSlice.actions
export const selectUser = (s) => s.auth.user
export default authSlice.reducer