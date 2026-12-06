
import { useEffect, useState } from "react"
import { useDispatch, useSelector } from "react-redux"
import {
  taskAdded,
  taskToggled,
  taskDeleted,
  selectTasks,
} from "../features/tasks/tasksSlice"
import { selectSubjects } from "../features/subjects/subjectsSlice"
import { useDebounce } from "../hooks/useDebounce"

const field =
  "rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm text-slate-900 outline-none transition placeholder:text-slate-400 focus:border-indigo-500 focus:ring-2 focus:ring-indigo-200 dark:border-slate-600 dark:bg-slate-800 dark:text-slate-100 dark:focus:ring-indigo-500/40"

function readFilterFromUrl() {
  const params = new URLSearchParams(window.location.search)
  const filter = params.get("filter")

  return ["all", "todo", "done"].includes(filter) ? filter : "all"
}

export default function TaskList() {
  const dispatch = useDispatch()
  const tasks = useSelector(selectTasks)
  const subjects = useSelector(selectSubjects)

  const [title, setTitle] = useState("")
  const [subjectId, setSubjectId] = useState(
    () => subjects[0]?.id ?? "",
  )

  // Search is local UI state, not global Redux state.
  const [search, setSearch] = useState("")
  const debouncedSearch = useDebounce(search, 300)

  // Filter is stored in the URL.
  const [filter, setFilter] = useState(readFilterFromUrl)

  useEffect(() => {
    function handlePopState() {
      setFilter(readFilterFromUrl())
    }

    window.addEventListener("popstate", handlePopState)

    return () => {
      window.removeEventListener("popstate", handlePopState)
    }
  }, [])

  function handleFilterChange(nextFilter) {
    setFilter(nextFilter)

    const params = new URLSearchParams(window.location.search)

    if (nextFilter === "all") {
      params.delete("filter")
    } else {
      params.set("filter", nextFilter)
    }

    const query = params.toString()
    const nextUrl = query
      ? `${window.location.pathname}?${query}`
      : window.location.pathname

    window.history.pushState({}, "", nextUrl)
  }

  const q = debouncedSearch.trim().toLowerCase()

  const visible = tasks
    .filter((task) => task.title.toLowerCase().includes(q))
    .filter(
      (task) =>
        filter === "all" ||
        (filter === "done" ? task.done : !task.done),
    )

  function subjectName(id) {
    return subjects.find((subject) => subject.id === id)?.name ?? "General"
  }

  function add(event) {
    event.preventDefault()

    if (!title.trim()) return

    dispatch(
      taskAdded({
        title: title.trim(),
        subjectId,
        dueDate: null,
      }),
    )

    setTitle("")
  }

  return (
    <section className="space-y-5 rounded-2xl border border-slate-200 bg-white p-6 shadow-sm dark:border-slate-800 dark:bg-slate-900">
      <h2 className="text-lg font-bold">Tasks</h2>

      {/* Local search and URL filter */}
      <div className="flex flex-col gap-2 sm:flex-row">
        <input
          type="search"
          value={search}
          onChange={(event) => setSearch(event.target.value)}
          placeholder="Search tasks..."
          aria-label="Search tasks"
          className={`${field} flex-1`}
        />

        <select
          value={filter}
          onChange={(event) => handleFilterChange(event.target.value)}
          aria-label="Filter tasks"
          className={field}
        >
          <option value="all">All</option>
          <option value="todo">To do</option>
          <option value="done">Done</option>
        </select>
      </div>

      {/* Add task form */}
      <form
        onSubmit={add}
        className="flex flex-col gap-2 rounded-xl bg-indigo-50 p-3 sm:flex-row dark:bg-indigo-950/40"
      >
        <input
          value={title}
          onChange={(event) => setTitle(event.target.value)}
          placeholder="New task..."
          aria-label="New task"
          className={`${field} flex-1`}
        />

        <select
          value={subjectId}
          onChange={(event) => setSubjectId(event.target.value)}
          aria-label="Subject"
          className={field}
        >
          {subjects.map((subject) => (
            <option key={subject.id} value={subject.id}>
              {subject.name}
            </option>
          ))}
        </select>

        <button
          type="submit"
          className="rounded-lg bg-indigo-600 px-5 py-2 text-sm font-semibold text-white transition hover:bg-indigo-700"
        >
          Add
        </button>
      </form>

      {/* Task list */}
      <ul className="space-y-2">
        {visible.map((task) => (
          <li
            key={task.id}
            className="flex items-center gap-3 rounded-xl border border-slate-200 px-4 py-3 transition hover:border-indigo-300 dark:border-slate-700 dark:hover:border-indigo-500"
          >
            <input
              type="checkbox"
              checked={task.done}
              onChange={() => dispatch(taskToggled(task.id))}
              aria-label={`Complete ${task.title}`}
              className="h-4 w-4 accent-indigo-600"
            />

            <div className="min-w-0 flex-1">
              <p
                className={`truncate text-sm font-medium ${
                  task.done ? "line-through opacity-50" : ""
                }`}
              >
                {task.title}
              </p>

              <span className="mt-1 inline-block rounded-full bg-violet-100 px-2 py-0.5 text-xs font-medium text-violet-700 dark:bg-violet-500/20 dark:text-violet-200">
                {subjectName(task.subjectId)}
              </span>
            </div>

            <button
              type="button"
              onClick={() => dispatch(taskDeleted(task.id))}
              aria-label={`Delete ${task.title}`}
              className="rounded-md p-1.5 text-slate-400 transition hover:bg-red-50 hover:text-red-600 dark:hover:bg-red-500/10"
            >
              Delete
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
