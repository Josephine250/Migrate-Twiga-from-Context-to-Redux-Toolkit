import { createSelector, createSlice } from "@reduxjs/toolkit"
import { timerStopped } from "../timer/timerSlice"
import { loggedOut } from "../auth/authSlice"

const sessionsSlice = createSlice({
  name: "sessions",
  initialState: [],
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(timerStopped, (state, action) => {
        state.push(action.payload)
      })
      .addCase(loggedOut, () => [])
  },
})

export default sessionsSlice.reducer

export const selectSessions = (s) => s.sessions

export const selectMinutesPerSubjectThisWeek = createSelector(
  [selectSessions, (_state, weekStart) => weekStart],
  (sessions, weekStart) => {
    const totals = {}
    for (const s of sessions) {
      if (s.startedAt >= weekStart) {
        totals[s.subjectId] = (totals[s.subjectId] ?? 0) + (s.stoppedAt - s.startedAt) / 60000
      }
    }
    return totals
  },
)