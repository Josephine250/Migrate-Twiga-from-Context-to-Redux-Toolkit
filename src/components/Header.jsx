
import { useDispatch, useSelector } from "react-redux"
import {
  loggedIn,
  loggedOut,
  selectUser,
} from "../features/auth/authSlice"
import { themeToggled, selectTheme } from "../UI/uiSlice"

const headerBtn =
  "rounded-lg bg-white/15 px-3 py-1.5 text-sm font-medium text-white transition hover:bg-white/25 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"

export default function Header() {
  const dispatch = useDispatch()
  const user = useSelector(selectUser)
  const theme = useSelector(selectTheme)

  function handleLogin() {
    dispatch(loggedIn({ name: "Aline" }))
  }

  function handleLogout() {
    dispatch(loggedOut())
  }

  return (
    <header className="bg-gradient-to-r from-indigo-700 via-indigo-900 to-violet-600 shadow-lg">
      <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-3 px-4 py-4">
        <div>
          <h1 className="text-xl font-extrabold leading-tight tracking-tight text-white">
            Twiga
          </h1>

          <p className="text-xs text-indigo-100">
            Let's learn with study plan
          </p>
        </div>

        <div className="flex items-center gap-2">
          <button
            onClick={() => dispatch(themeToggled())}
            className={headerBtn}
          >
            {theme === "dark" ? "Light" : "Dark"}
          </button>

          {user ? (
            <>
              <span className="hidden text-sm text-indigo-100 sm:inline">
                Hi, {user.name}
              </span>

              <button onClick={handleLogout} className={headerBtn}>
                Log out
              </button>
            </>
          ) : (
            <button onClick={handleLogin} className={headerBtn}>
              Log in
            </button>
          )}
        </div>
      </div>
    </header>
  )
}
