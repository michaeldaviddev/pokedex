import { useEffect, lazy, Suspense } from "react"
import { QueryClient, QueryClientProvider } from "@tanstack/react-query"
import { createBrowserRouter, RouterProvider, useParams, useNavigate } from "react-router"
import LoginPage from "./pages/LoginPage"
import { useThemeStore } from "./store/theme"
import { useToastStore } from "./store/toast"
import HomePage from "./pages/HomePage"
import ProtectedRoute from "./components/ProtectedRoute"
import MainLayout from "./layouts/MainLayout"

const queryClient = new QueryClient()

const DetailPage = lazy(() => import("mfeDetail/DetailPage"))
const HistoryPage = lazy(() => import("mfeHistory/HistoryPage"))

function DetailPageWrapper() {
  const { id } = useParams()
  const navigate = useNavigate()
  const showToast = useToastStore((s) => s.show)
  return (
    <Suspense fallback={<div>Loading...</div>}>
      <DetailPage
        pokemonId={id}
        onBack={() => navigate(-1)}
        onPokemonView={(name) => showToast(`Último Pokémon visitado: ${name}`)}
      />
    </Suspense>
  )
}

const router = createBrowserRouter([
  {
    path: "/",
    element: <LoginPage />,
  },
  {
    element: <ProtectedRoute />,
    children: [
      {
        element: <MainLayout />,
        children: [
          {
            path: "/home",
            element: <HomePage />,
          },
          {
            path: "/pokemon/:id",
            element: <DetailPageWrapper />,
          },
          {
            path: "/history",
            element: (
              <Suspense fallback={<div>Loading...</div>}>
                <HistoryPage />
              </Suspense>
            ),
          },
        ],
      },
    ],
  },
])

function App() {
  const theme = useThemeStore((s) => s.theme)

  useEffect(() => {
    document.documentElement.setAttribute("data-theme", theme)
  }, [theme])

  return (
    <QueryClientProvider client={queryClient}>
      <RouterProvider router={router} />
    </QueryClientProvider>
  )
}

export default App
