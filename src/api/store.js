import { configureStore } from "@reduxjs/toolkit"
import uiReducer from "../UI/uiSlice"
import timerReducer from "../features/timer/timerSlice"
import sessionsReducer from "../features/sessions/sessionsSlice"

export const store = configureStore({
  reducer: { ui: uiReducer, timer: timerReducer, sessions: sessionsReducer },
})

