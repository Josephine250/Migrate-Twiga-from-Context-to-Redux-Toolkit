
import { useSelector } from "react-redux"
import {
  selectCompletedCount,
} from "../features/tasks/tasksSlice"
import { selectSubjects } from "../features/subjects/subjectsSlice"
import { selectMinutesPerSubjectThisWeek } from "../features/sessions/sessionsSlice"

function startOfWeek() {
  const date = new Date()
  date.setHours(0, 0, 0, 0)
  date.setDate(date.getDate() - ((date.getDay() + 6) % 7))
  return date.getTime()
}

export default function Stats() {
  const completed = useSelector(selectCompletedCount)
  const subjects = useSelector(selectSubjects)

  const weekStart = startOfWeek()

  const minutes = useSelector((state) =>
    selectMinutesPerSubjectThisWeek(state, weekStart),
  )

  return (
    <section className="space-y-4 rounded-2xl border border-slate-200 bg-white p-6 shadow-sm dark:border-slate-800 dark:bg-slate-900">
      <h2 className="text-lg font-bold">This week</h2>

      <div className="rounded-xl bg-violet-50 p-4 text-center dark:bg-violet-500/10">
        <p className="text-xs font-medium uppercase tracking-wide text-violet-600 dark:text-violet-300">
          Completed tasks
        </p>

        <p className="text-3xl font-extrabold tabular-nums text-violet-700 dark:text-violet-200">
          {completed}
        </p>
      </div>

      <ul className="space-y-2 text-sm">
        {subjects.map((subject) => (
          <li
            key={subject.id}
            className="flex items-center justify-between rounded-lg bg-slate-50 px-3 py-2 dark:bg-slate-800"
          >
            <span>{subject.name}</span>

            <strong className="tabular-nums">
              {(minutes[subject.id] ?? 0).toFixed(1)} min
            </strong>
          </li>
        ))}
      </ul>
    </section>
  )
}
