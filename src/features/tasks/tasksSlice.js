import { createSelector, createSlice, nanoid } from "@reduxjs/toolkit"
import { loggedOut } from "../auth/authSlice"

const tasksSlice = createSlice({
  name: "tasks",
  initialState: [],
  reducers: {
    taskAdded: {
      reducer(state, action) {
        state.push(action.payload)
      },
      // prepare runs BEFORE the reducer: impure work (id, time) lives here
      prepare({ title, subjectId, dueDate = null }) {
        return {
          payload: { id: nanoid(), title, subjectId, dueDate, done: false, createdAt: Date.now() },
        }
      },
    },
    taskToggled(state, action) {
      const task = state.find((t) => t.id === action.payload)
      if (task) task.done = !task.done
    },
    taskDeleted(state, action) {
      return state.filter((t) => t.id !== action.payload)
    },
  },
  extraReducers: (builder) => {
    builder.addCase(loggedOut, () => [])
  },
})

export const { taskAdded, taskToggled, taskDeleted } = tasksSlice.actions
export default tasksSlice.reducer

// ---------- Selectors ----------
export const selectTasks = (s) => s.tasks

export const selectCompletedCount = createSelector([selectTasks], (tasks) =>
  tasks.filter((t) => t.done).length,
)

// Selector factory: each component gets its own memoised selector
export const selectTasksBySubject = (subjectId) =>
  createSelector([selectTasks], (tasks) => tasks.filter((t) => t.subjectId === subjectId))

// "today" is passed in (ISO date string), so the selector stays pure
export const selectOverdueTasks = createSelector(
  [selectTasks, (_state, today) => today],
  (tasks, today) => tasks.filter((t) => !t.done && t.dueDate && t.dueDate < today),
)