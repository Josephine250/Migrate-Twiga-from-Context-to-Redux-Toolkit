import { createContext, useContext, useEffect, useReducer } from "react"

const AppContext = createContext(null)

const initialState = {
  tasks: [],
  subjects: [
    { id: "math", name: "Mathematics" },
    { id: "bio", name: "Biology" },
  ],
  filter: "all", // "all" | "todo" | "done"
  search: "", // PROBLEM: local UI state stored globally
  theme: "light",
  user: null,
}

function loadFromStorage(initial) {
  try {
    const saved = JSON.parse(localStorage.getItem("twiga"))
    return saved ? { ...initial, ...saved } : initial
  } catch {
    return initial
  }
}

function appReducer(state, action) {
  switch (action.type) {
    case "ADD_TASK":
      return { ...state, tasks: [...state.tasks, action.task] }
    case "TOGGLE_TASK":
      return {
        ...state,
        tasks: state.tasks.map((t) => (t.id === action.id ? { ...t, done: !t.done } : t)),
      }
    case "DELETE_TASK":
      return { ...state, tasks: state.tasks.filter((t) => t.id !== action.id) }
    case "ADD_SUBJECT":
      return { ...state, subjects: [...state.subjects, action.subject] }
    case "SET_FILTER":
      return { ...state, filter: action.filter }
    case "SET_SEARCH":
      return { ...state, search: action.search }
    case "TOGGLE_THEME":
      return { ...state, theme: state.theme === "dark" ? "light" : "dark" }
    case "LOGIN":
      return { ...state, user: action.user }
    case "LOGOUT":
      return { ...state, user: null, tasks: [] }
    default:
      return state
  }
}

export function AppProvider({ children }) {
  const [state, dispatch] = useReducer(appReducer, initialState, loadFromStorage)

  // PROBLEM: the WHOLE state is saved on every change
  useEffect(() => {
    localStorage.setItem("twiga", JSON.stringify(state))
  }, [state])

  // PROBLEM: a side effect hidden inside the provider
  useEffect(() => {
    document.documentElement.classList.toggle("dark", state.theme === "dark")
  }, [state.theme])

  // PROBLEM: a new object on every render, so every consumer re-renders
  return <AppContext.Provider value={{ state, dispatch }}>{children}</AppContext.Provider>
}

export const useApp = () => useContext(AppContext)