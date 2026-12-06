import { useApp } from "../context/AppContext"

const headerBtn =
  "rounded-lg bg-white/15 px-3 py-1.5 text-sm font-medium text-white transition hover:bg-white/25 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"

export default function Header() {
  const { state, dispatch } = useApp()

  return (
    <header className="bg-gradient-to-r from-indigo-700 via-indigo-900 to-violet-600 shadow-lg">
      <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-3 px-4 py-4">
        <div className="flex items-center gap-3">
         
          <div>
            <h1 className="text-xl font-extrabold leading-tight tracking-tight text-white">Twiga</h1>
            <p className="text-xs text-indigo-100">Let's learn with study plan</p>
          </div>
        </div>

        <div className="flex items-center gap-2">
          <button onClick={() => dispatch({ type: "TOGGLE_THEME" })} className={headerBtn}>
            {state.theme === "dark" ? "☀ Light" : "🌙 Dark"}
          </button>

          {state.user ? (
            <>
              <span className="hidden text-sm text-indigo-100 sm:inline">Hi, {state.user.name}</span>
              <button onClick={() => dispatch({ type: "LOGOUT" })} className={headerBtn}>
                Log out
              </button>
            </>
          ) : (
            <button
              onClick={() => dispatch({ type: "LOGIN", user: { name: "Aline" } })}
              className={headerBtn}
            >
              Log in
            </button>
          )}
        </div>
      </div>
    </header>
  )
}