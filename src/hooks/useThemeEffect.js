
import { useEffect } from "react"
import { useSelector } from "react-redux"
import { selectTheme } from "../UI/uiSlice"

export function useThemeEffect() {
  const theme = useSelector(selectTheme)

  useEffect(() => {
    document.documentElement.classList.toggle("dark", theme === "dark")
  }, [theme])
}
