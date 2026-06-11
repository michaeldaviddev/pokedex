import type { PokemonEntry } from "../api/pokemon"
import { usePokemonByType } from "../api/pokemon"
import PokemonCard from "./PokemonCard"

function TypeSection({
  type,
  onSelectPokemon,
}: Readonly<{ type: string; onSelectPokemon?: (pokemon: PokemonEntry) => void }>) {
  const { data, isLoading, isError } = usePokemonByType(type)

  return (
    <section>
      <div className="flex items-center gap-3 mb-4">
        <h2 className="text-xl font-bold text-base-content capitalize">{type}</h2>
      </div>

      {isLoading && (
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-3">
          {Array.from({ length: 10 }).map((_, i) => (
            <div
              key={i}
              className="flex flex-col items-center rounded-2xl bg-base-200/50 p-3 animate-pulse"
            >
              <div className="size-24 rounded-lg bg-base-300 mb-2" />
              <div className="h-3 w-16 rounded bg-base-300" />
            </div>
          ))}
        </div>
      )}

      {isError && (
        <p className="text-sm text-error">Error al cargar Pokémon de tipo {type}</p>
      )}

      {data && (
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-3">
          {data.map((pkmn) => (
            <PokemonCard
                key={pkmn.id}
                pokemon={pkmn}
                onClick={() => onSelectPokemon?.(pkmn)}
              />
          ))}
        </div>
      )}
    </section>
  )
}

export default TypeSection
