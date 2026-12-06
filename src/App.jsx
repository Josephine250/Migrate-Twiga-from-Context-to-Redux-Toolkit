
import Header from "./components/Header"
import TaskList from "./components/TaskList"
import Timer from "./components/Timer"
import Stats from "./components/Stats"
import { useThemeEffect } from "./hooks/useThemeEffect"

export default function App() {
  useThemeEffect()

  return (
    <div className="min-h-screen bg-slate-100 text-slate-900 transition-colors dark:bg-slate-950 dark:text-slate-100">
      <Header />

      <main className="mx-auto grid max-w-6xl gap-6 px-4 py-8 lg:grid-cols-3">
        <div className="lg:col-span-2">
          <TaskList />
        </div>

        <div className="space-y-6">
          <Timer />
          <Stats />
        </div>
      </main>
    </div>
  )
}
