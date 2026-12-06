import { useState } from "react"
import { useApp } from "../context/AppContext"

const field =
  "rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm text-slate-900 outline-none transition placeholder:text-slate-400 focus:border-indigo-500 focus:ring-2 focus:ring-indigo-200 dark:border-slate-600 dark:bg-slate-800 dark:text-slate-100 dark:focus:ring-indigo-500/40"

export default function TaskList() {
  const { state, dispatch } = useApp()
  const [title, setTitle] = useState("")
  const [subjectId, setSubjectId] = useState(state.subjects[0]?.id ?? "")

  const q = state.search.trim().toLowerCase()
  const visible = state.tasks
    .filter((t) => t.title.toLowerCase().includes(q))
    .filter((t) => state.filter === "all" || (state.filter === "done" ? t.done : !t.done))

  const subjectName = (id) => state.subjects.find((s) => s.id === id)?.name ?? "General"

  function add(e) {
    e.preventDefault()
    if (!title.trim()) return
    dispatch({
      type: "ADD_TASK",
      task: {
        id: crypto.randomUUID(), // PROBLEM: impure work done in the component
        title: title.trim(),
        subjectId,
        done: false,
        createdAt: Date.now(),
        dueDate: null,
      },
    })
    setTitle("")
  }

  return (
    <section className="space-y-5 rounded-2xl border border-slate-200 bg-white p-6 shadow-sm dark:border-slate-800 dark:bg-slate-900">
      <h2 className="text-lg font-bold">Tasks</h2>

      {/* Search and filter */}
      <div className="flex flex-col gap-2 sm:flex-row">
        <input
          type="search"
          value={state.search}
          onChange={(e) => dispatch({ type: "SET_SEARCH", search: e.target.value })}
          placeholder="Search tasks…"
          aria-label="Search tasks"
          className={`${field} flex-1`}
        />
        <select
          value={state.filter}
          onChange={(e) => dispatch({ type: "SET_FILTER", filter: e.target.value })}
          aria-label="Filter tasks"
          className={field}
        >
          <option value="all">All</option>
          <option value="todo">To do</option>
          <option value="done">Done</option>
        </select>
      </div>

      {/* Add form */}
      <form
        onSubmit={add}
        className="flex flex-col gap-2 rounded-xl bg-indigo-50 p-3 sm:flex-row dark:bg-indigo-950/40"
      >
        <input
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          placeholder="New task…"
          aria-label="New task"
          className={`${field} flex-1`}
        />
        <select
          value={subjectId}
          onChange={(e) => setSubjectId(e.target.value)}
          aria-label="Subject"
          className={field}
        >
          {state.subjects.map((s) => (
            <option key={s.id} value={s.id}>
              {s.name}
            </option>
          ))}
        </select>
        <button className="rounded-lg bg-indigo-600 px-5 py-2 text-sm font-semibold text-white transition hover:bg-indigo-700 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-600">
          Add
        </button>
      </form>

      {/* List */}
      <ul className="space-y-2">
        {visible.map((t) => (
          <li
            key={t.id}
            className="flex items-center gap-3 rounded-xl border border-slate-200 px-4 py-3 transition hover:border-indigo-300 dark:border-slate-700 dark:hover:border-indigo-500"
          >
            <input
              type="checkbox"
              checked={t.done}
              onChange={() => dispatch({ type: "TOGGLE_TASK", id: t.id })}
              aria-label={`Complete ${t.title}`}
              className="h-4 w-4 accent-indigo-600"
            />
            <div className="min-w-0 flex-1">
              <p className={`truncate text-sm font-medium ${t.done ? "line-through opacity-50" : ""}`}>
                {t.title}
              </p>
              <span className="mt-1 inline-block rounded-full bg-violet-100 px-2 py-0.5 text-xs font-medium text-violet-700 dark:bg-violet-500/20 dark:text-violet-200">
                {subjectName(t.subjectId)}
              </span>
            </div>
            <button
              onClick={() => dispatch({ type: "DELETE_TASK", id: t.id })}
              aria-label={`Delete ${t.title}`}
              className="rounded-md p-1.5 text-slate-400 transition hover:bg-red-50 hover:text-red-600 dark:hover:bg-red-500/10"
            >
              ✕
            </button>
          </li>
        ))}

        {visible.length === 0 && (
          <li className="rounded-xl border border-dashed border-slate-300 p-6 text-center text-sm text-slate-500 dark:border-slate-700">
            No tasks to show.
          </li>
        )}
      </ul>
    </section>
  )
}