import { useEffect } from "react"
import { usePokemonDetail } from "../api/pokemon"

interface DetailPageProps {
  pokemonId?: string | number
  onBack?: () => void
  onPokemonView?: (name: string) => void
}

function DetailPage({ pokemonId, onBack, onPokemonView }: Readonly<DetailPageProps>) {
  const {
    data: pokemon,
    isLoading,
    isError,
    error,
  } = usePokemonDetail(pokemonId)

  useEffect(() => {
    if (pokemon) {
      onPokemonView?.(pokemon.name)
      const history = JSON.parse(
        localStorage.getItem("pokedex-history") || "[]",
      )
      const filtered = history.filter(
        (e: { id: number }) => e.id !== pokemon.id,
      )
      filtered.unshift({
        id: pokemon.id,
        name: pokemon.name,
        sprite: pokemon.sprites.other["official-artwork"].front_default,
        visitedAt: Date.now(),
      })
      localStorage.setItem(
        "pokedex-history",
        JSON.stringify(filtered.slice(0, 100)),
      )
    }
  }, [pokemon])

  if (isLoading) {
    return (
      <main className="min-h-screen bg-base-100">
        <div className="mx-auto max-w-2xl px-4 py-8">
          <div className="skeleton mb-8 h-10 w-24" />
          <div className="flex flex-col items-center gap-6">
            <div className="skeleton size-72 rounded-2xl" />
            <div className="skeleton h-8 w-48" />
            <div className="flex gap-2">
              <div className="skeleton h-6 w-16" />
              <div className="skeleton h-6 w-16" />
            </div>
          </div>
        </div>
      </main>
    )
  }

  if (isError) {
    return (
      <main className="min-h-screen bg-base-100">
        <div className="mx-auto max-w-2xl px-4 py-8">
          {onBack && (
            <button onClick={onBack} className="btn btn-ghost btn-sm mb-8">
              ← Volver
            </button>
          )}
          <div className="mt-16 flex flex-col items-center gap-4">
            <p className="text-lg text-error">Error al cargar el Pokémon</p>
            <p className="text-sm text-base-content/60">
              {error instanceof Error ? error.message : "Error desconocido"}
            </p>
          </div>
        </div>
      </main>
    )
  }

  if (!pokemon) {
    return (
      <main className="min-h-screen bg-base-100">
        <div className="mx-auto max-w-2xl px-4 py-8">
          {onBack && (
            <button onClick={onBack} className="btn btn-ghost btn-sm mb-8">
              ← Volver
            </button>
          )}
          <div className="mt-16 flex flex-col items-center gap-4">
            <p className="text-lg text-base-content/60">
              Pokémon no encontrado
            </p>
          </div>
        </div>
      </main>
    )
  }

  const sprite = pokemon.sprites.other["official-artwork"].front_default

  return (
    <main className="min-h-screen bg-base-100">
      <div className="mx-auto max-w-2xl px-4 py-8">
        {onBack && (
          <button onClick={onBack} className="btn btn-ghost btn-sm mb-8">
            ← Volver
          </button>
        )}

        <article className="card bg-base-200/50">
          <figure className="flex justify-center px-8 pt-8">
            <img
              src={sprite}
              alt={pokemon.name}
              className="size-72 object-contain drop-shadow-xl"
            />
          </figure>

          <div className="card-body items-center text-center">
            <span className="font-mono text-sm text-base-content/50">
              #{String(pokemon.id).padStart(4, "0")}
            </span>
            <h1 className="card-title text-3xl capitalize">{pokemon.name}</h1>
          </div>
        </article>
      </div>
    </main>
  )
}

export default DetailPage
