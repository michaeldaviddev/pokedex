import { Navigate, Outlet } from "react-router"
import { useAuthStore } from "../store/auth"

function ProtectedRoute() {
  const user = useAuthStore((s) => s.user)

  if (!user) {
    return <Navigate to="/" replace />
  }

  return <Outlet />
}

export default ProtectedRoute
