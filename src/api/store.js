
import { configureStore } from "@reduxjs/toolkit"

import uiReducer from "../UI/uiSlice"
import authReducer from "../features/auth/authSlice"
import tasksReducer from "../features/tasks/tasksSlice"
import subjectsReducer, {
  defaultSubjects,
} from "../features/subjects/subjectsSlice"
import timerReducer from "../features/timer/timerSlice"
import sessionsReducer from "../features/sessions/sessionsSlice"

const STORAGE_KEY = "twiga"

function loadPersistedState() {
  try {
    const saved = JSON.parse(localStorage.getItem(STORAGE_KEY))

    if (!saved) return undefined

    return {
      tasks: Array.isArray(saved.tasks) ? saved.tasks : [],
      subjects: Array.isArray(saved.subjects)
        ? saved.subjects
        : defaultSubjects,
      sessions: Array.isArray(saved.sessions) ? saved.sessions : [],
      ui: {
        theme: saved.ui?.theme ?? saved.theme ?? "light",
      },
    }
  } catch (error) {
    console.error("Could not load saved Twiga data:", error)
    return undefined
  }
}

export const store = configureStore({
  reducer: {
    ui: uiReducer,
    auth: authReducer,
    tasks: tasksReducer,
    subjects: subjectsReducer,
    timer: timerReducer,
    sessions: sessionsReducer,
  },

  preloadedState: loadPersistedState(),
})

// Throttled persistence: save only selected Redux state.
let saveTimeout

store.subscribe(() => {
  clearTimeout(saveTimeout)

  saveTimeout = setTimeout(() => {
    const { tasks, subjects, sessions, ui } = store.getState()

    try {
      localStorage.setItem(
        STORAGE_KEY,
        JSON.stringify({
          tasks,
          subjects,
          sessions,
          ui,
        }),
      )
    } catch (error) {
      console.error("Could not save Twiga data:", error)
    }
  }, 500)
})
