import { createSlice, nanoid } from "@reduxjs/toolkit"

const initialState = { running: false, startedAt: null, subjectId: null }

const timerSlice = createSlice({
  name: "timer",
  initialState,
  reducers: {
    timerStarted: {
      reducer(state, action) {
        state.running = true
        state.startedAt = action.payload.startedAt
        state.subjectId = action.payload.subjectId
      },
      prepare(subjectId) {
        return { payload: { subjectId, startedAt: Date.now() } }
      },
    },
    timerStopped: {
      reducer() {
        return initialState
      },
      prepare({ subjectId, startedAt }) {
        return { payload: { id: nanoid(), subjectId, startedAt, stoppedAt: Date.now() } }
      },
    },
  },
})

export const { timerStarted, timerStopped } = timerSlice.actions
export default timerSlice.reducer