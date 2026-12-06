
import { useEffect, useState } from "react"
import { useDispatch, useSelector } from "react-redux"
import { selectSubjects } from "../features/subjects/subjectsSlice"
import { timerStarted, timerStopped } from "../features/timer/timerSlice"

function TimerDisplay({ running, startedAt }) {
  const [now, setNow] = useState(() => Date.now())

  useEffect(() => {
    if (!running) return

    const id = setInterval(() => {
      setNow(Date.now())
    }, 1000)

    return () => clearInterval(id)
  }, [running])

  const elapsed =
    running && startedAt
      ? Math.max(0, Math.floor((now - startedAt) / 1000))
      : 0

  const mm = String(Math.floor(elapsed / 60)).padStart(2, "0")
  const ss = String(elapsed % 60).padStart(2, "0")

  return (
    <p
      className={`rounded-xl py-4 text-5xl font-extrabold tabular-nums ${
        running
          ? "bg-indigo-600 text-white"
          : "bg-slate-100 text-slate-700 dark:bg-slate-800 dark:text-slate-200"
      }`}
    >
      {mm}:{ss}
    </p>
  )
}

export default function Timer() {
  const dispatch = useDispatch()
  const subjects = useSelector(selectSubjects)

  const { running, startedAt, subjectId: activeSubjectId } = useSelector(
    (state) => state.timer,
  )

  const [subjectId, setSubjectId] = useState(
    () => subjects[0]?.id ?? "",
  )

  return (
    <section className="space-y-4 rounded-2xl border border-slate-200 bg-white p-6 text-center shadow-sm dark:border-slate-800 dark:bg-slate-900">
      <h2 className="text-lg font-bold">Study timer</h2>

      <TimerDisplay running={running} startedAt={startedAt} />

      {!running ? (
        <div className="flex justify-center gap-2">
          <select
            value={subjectId}
            onChange={(event) => setSubjectId(event.target.value)}
            aria-label="Subject"
            className="rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm dark:border-slate-600 dark:bg-slate-800"
          >
            {subjects.map((subject) => (
              <option key={subject.id} value={subject.id}>
                {subject.name}
              </option>
            ))}
          </select>

          <button
            onClick={() => dispatch(timerStarted(subjectId))}
            disabled={!subjectId}
            className="rounded-lg bg-emerald-600 px-5 py-2 text-sm font-semibold text-white transition hover:bg-emerald-700 disabled:opacity-50"
          >
            Start
          </button>
        </div>
      ) : (
        <button
          onClick={() =>
            dispatch(timerStopped({ subjectId: activeSubjectId, startedAt }))
          }
          className="rounded-lg bg-red-600 px-5 py-2 text-sm font-semibold text-white transition hover:bg-red-700"
        >
          Stop
        </button>
      )}
    </section>
  )
}
