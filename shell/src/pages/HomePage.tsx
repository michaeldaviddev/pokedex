import { POKEMON_TYPES } from "../api/pokemon"
import Header from "../components/Header"
import TypeSection from "../components/TypeSection"

function HomePage() {
  return (
    <div className="min-h-screen bg-base-100">
      <Header />

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="mb-10">
          <h1 className="text-3xl sm:text-4xl font-bold text-base-content mb-2">
            Tipos de Pokémon
          </h1>
        </div>

        <div className="space-y-10">
          {POKEMON_TYPES.map((type) => (
            <TypeSection key={type} type={type} />
          ))}
        </div>
      </main>
    </div>
  )
}

export default HomePage
