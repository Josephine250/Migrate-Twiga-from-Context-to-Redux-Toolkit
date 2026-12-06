import { useEffect, useState } from "react"
import { useApp } from "../context/AppContext"

export default function Timer() {
  const { state, dispatch } = useApp()
  const [subjectId, setSubjectId] = useState(state.subjects[0]?.id ?? "")
  const { running, elapsed, startedAt } = state.timer

  // PROBLEM: dispatches to the global store every second
  useEffect(() => {
    if (!running) return
    const id = setInterval(() => dispatch({ type: "TICK" }), 1000)
    return () => clearInterval(id)
  }, [running, dispatch])

  function stop() {
    dispatch({
      type: "STOP_TIMER",
      session: {
        id: crypto.randomUUID(),
        subjectId: state.timer.subjectId,
        startedAt,
        stoppedAt: Date.now(),
      },
    })
  }

  const mm = String(Math.floor(elapsed / 60)).padStart(2, "0")
  const ss = String(elapsed % 60).padStart(2, "0")

  return (
    <section className="space-y-4 rounded-2xl border border-slate-200 bg-white p-6 text-center shadow-sm dark:border-slate-800 dark:bg-slate-900">
      <h2 className="text-lg font-bold">Study timer</h2>

      <p
        className={`rounded-xl py-4 text-5xl font-extrabold tabular-nums ${
          running
            ? "bg-indigo-600 text-white"
            : "bg-slate-100 text-slate-700 dark:bg-slate-800 dark:text-slate-200"
        }`}
      >
        {mm}:{ss}
      </p>

      {!running ? (
        <div className="flex justify-center gap-2">
          <select
            value={subjectId}
            onChange={(e) => setSubjectId(e.target.value)}
            aria-label="Subject"
            className="rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm dark:border-slate-600 dark:bg-slate-800"
          >
            {state.subjects.map((s) => (
              <option key={s.id} value={s.id}>
                {s.name}
              </option>
            ))}
          </select>
          <button
            onClick={() => dispatch({ type: "START_TIMER", subjectId })}
            className="rounded-lg bg-emerald-600 px-5 py-2 text-sm font-semibold text-white transition hover:bg-emerald-700"
          >
            Start
          </button>
        </div>
      ) : (
        <button
          onClick={stop}
          className="rounded-lg bg-red-600 px-5 py-2 text-sm font-semibold text-white transition hover:bg-red-700"
        >
          Stop
        </button>
      )}
    </section>
  )
}