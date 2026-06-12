import { useState } from "react"
import { useNavigate } from "react-router"
import { useAuthStore } from "../store/auth"
import { useThemeStore } from "../store/theme"
import { SunIcon, MoonIcon } from "../components/Icons"

function LoginPage() {
  const navigate = useNavigate()
  const login = useAuthStore((s) => s.login)
  const theme = useThemeStore((s) => s.theme)
  const toggleTheme = useThemeStore((s) => s.toggle)
  const [username, setUsername] = useState("")
  const [password, setPassword] = useState("")
  const [error, setError] = useState("")

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault()
    setError("")

    if (!username.trim()) {
      setError("El nombre de usuario es obligatorio")
      return
    }
    if (!password.trim()) {
      setError("La contraseña es obligatoria")
      return
    }

    login(username.trim())
    navigate("/home", { replace: true })
  }

  return (
    <main className="relative flex min-h-screen items-center justify-center bg-base-200 p-4">
      <button
        onClick={toggleTheme}
        className="btn btn-ghost btn-circle absolute right-4 top-4"
        aria-label="Cambiar tema"
      >
        {theme === "light" ? <MoonIcon className="size-5" /> : <SunIcon className="size-5" />}
      </button>

      <div className="card w-full max-w-md bg-base-100 shadow-xl">
        <div className="card-body items-center text-center">
          <h1 className="card-title text-3xl font-bold">POKEDEX</h1>

          <form onSubmit={handleSubmit} className="flex w-full flex-col gap-4">
            <input
              type="text"
              placeholder="Usuario"
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              className="input input-bordered w-full"
            />

            <input
              type="password"
              placeholder="Contraseña"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="input input-bordered w-full"
            />

            {error && (
              <p className="text-sm text-error">{error}</p>
            )}

            <button type="submit" className="btn btn-primary w-full">
              Ingresar
            </button>
          </form>
        </div>
      </div>
    </main>
  )
}

export default LoginPage
