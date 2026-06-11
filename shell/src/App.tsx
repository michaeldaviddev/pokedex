import { lazy, Suspense } from "react"
import { createBrowserRouter, RouterProvider } from "react-router"
import LoginPage from "./pages/LoginPage"
import HomePage from "./pages/HomePage"
import ProtectedRoute from "./components/ProtectedRoute"

const DetailPage = lazy(() => import("./pages/DetailPage"))
const HistoryPage = lazy(() => import("./pages/HistoryPage"))

const router = createBrowserRouter([
  {
    path: "/",
    element: <LoginPage />,
  },
  {
    element: <ProtectedRoute />,
    children: [
      {
        path: "/home",
        element: <HomePage />,
      },
      {
        path: "/pokemon/:id",
        element: (
          <Suspense fallback={<div>Loading...</div>}>
            <DetailPage />
          </Suspense>
        ),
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
])

function App() {
  return <RouterProvider router={router} />
}

export default App
