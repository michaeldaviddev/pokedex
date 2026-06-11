import { QueryClient, QueryClientProvider } from "@tanstack/react-query"
import DetailPage from "./pages/DetailPage"

const queryClient = new QueryClient()

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <DetailPage pokemonId="25" onBack={() => alert("back")} />
    </QueryClientProvider>
  )
}

export default App
