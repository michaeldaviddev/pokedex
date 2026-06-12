import { Link, useNavigate } from "react-router"
import { useAuthStore } from "../store/auth"
import { useThemeStore } from "../store/theme"
import { SunIcon, MoonIcon } from "../components/Icons"

function Header({ onSearchClick }: { onSearchClick?: () => void }) {
  const navigate = useNavigate()
  const user = useAuthStore((s) => s.user)
  const logout = useAuthStore((s) => s.logout)
  const theme = useThemeStore((s) => s.theme)
  const toggleTheme = useThemeStore((s) => s.toggle)

  function handleLogout() {
    logout()
    navigate("/", { replace: true })
  }

  return (
    <header className="sticky top-0 z-50 border-b border-base-200 bg-base-100/80 backdrop-blur-md">
      <nav className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        <div className="flex items-center gap-3">
          <span className="text-2xl font-bold text-base-content sm:text-3xl">
            Pokédex
          </span>
        </div>

        <div className="flex items-center gap-6">
          <button
            onClick={onSearchClick}
            className="btn btn-ghost btn-sm"
            aria-label="Buscar Pokémon"
          >
            Buscar
          </button>

          <Link
            to="/home"
            className="link link-hover text-sm font-medium text-base-content/70 transition-colors hover:text-base-content"
          >
            Inicio
          </Link>

          <Link
            to="/history"
            className="link link-hover text-sm font-medium text-base-content/70 transition-colors hover:text-base-content"
          >
            Historial
          </Link>

          <button
            onClick={toggleTheme}
            className="btn btn-ghost btn-sm btn-circle"
            aria-label="Cambiar tema"
          >
            {theme === "light" ? <MoonIcon className="size-4" /> : <SunIcon className="size-4" />}
          </button>

          {user && (
            <details className="dropdown dropdown-end">
              <summary className="btn btn-ghost btn-sm gap-2">
                {user}
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  className="size-4"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M19 9l-7 7-7-7"
                  />
                </svg>
              </summary>
              <ul className="menu dropdown-content z-10 w-44 rounded-box bg-base-100 p-2 shadow">
                <li>
                  <button onClick={handleLogout} type="button">
                    Cerrar sesión
                  </button>
                </li>
              </ul>
            </details>
          )}
        </div>
      </nav>
    </header>
  )
}

export default Header
