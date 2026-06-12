import { useNavigate } from "react-router"
import type { PokemonEntry } from "../api/pokemon"
import { POKEMON_TYPES } from "../api/pokemon"
import TypeSection from "../components/TypeSection"

function HomePage() {
  const navigate = useNavigate()

  function handleSelectPokemon(pokemon: PokemonEntry) {
    navigate(`/pokemon/${pokemon.id}`)
  }

  return (
    <main className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
      <div className="mb-10">
        <h1 className="mb-2 text-3xl font-bold text-base-content sm:text-4xl">
          Tipos de Pokémon
        </h1>
      </div>

      <div className="space-y-10">
        {POKEMON_TYPES.map((type) => (
          <TypeSection
            key={type}
            type={type}
            onSelectPokemon={handleSelectPokemon}
          />
        ))}
      </div>
    </main>
  )
}

export default HomePage
