import { create } from "zustand"

interface AuthState {
  user: string | null
  login: (username: string) => boolean
  logout: () => void
}

const STORAGE_KEY = "pokedex-user"

function loadUser(): string | null {
  try {
    return localStorage.getItem(STORAGE_KEY)
  } catch {
    return null
  }
}

export const useAuthStore = create<AuthState>((set) => ({
  user: loadUser(),
  login: (username: string) => {
    try {
      localStorage.setItem(STORAGE_KEY, username)
    } catch {
      /* noop */
    }
    set({ user: username })
    return true
  },
  logout: () => {
    try {
      localStorage.removeItem(STORAGE_KEY)
    } catch {
      /* noop */
    }
    set({ user: null })
  },
}))
