import { create } from "zustand"

export type Theme = "light" | "dark"

interface ThemeState {
  theme: Theme
  toggle: () => void
}

const STORAGE_KEY = "pokedex-theme"

function loadTheme(): Theme {
  try {
    const stored = localStorage.getItem(STORAGE_KEY)
    if (stored === "light" || stored === "dark") return stored
  } catch {
    /* noop */
  }
  return "light"
}

export const useThemeStore = create<ThemeState>((set) => ({
  theme: loadTheme(),
  toggle: () =>
    set((state) => {
      const next = state.theme === "light" ? "dark" : "light"
      try {
        localStorage.setItem(STORAGE_KEY, next)
      } catch {
        /* noop */
      }
      return { theme: next }
    }),
}))
