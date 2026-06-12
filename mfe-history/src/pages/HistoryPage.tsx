interface HistoryEntry {
  id: number
  name: string
  sprite: string
  visitedAt: number
}

function HistoryPage() {
  const history: HistoryEntry[] = JSON.parse(
    localStorage.getItem("pokedex-history") || "[]",
  )

  if (history.length === 0) {
    return (
      <main className="mx-auto max-w-2xl px-4 py-8">
        <h1 className="mb-8 text-2xl font-bold text-base-content sm:text-3xl">
          Historial
        </h1>
        <p className="text-base-content/50">No hay Pokémon visitados</p>
      </main>
    )
  }

  return (
    <main className="mx-auto max-w-2xl px-4 py-8">
      <h1 className="mb-8 text-2xl font-bold text-base-content sm:text-3xl">
        Historial
      </h1>

      <div className="space-y-2">
        {history.map((entry) => (
          <div
            key={entry.id}
            className="flex items-center gap-4 rounded-xl bg-base-200/50 p-3"
          >
            <img
              src={`https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/${entry.id}.png`}
              alt={entry.name}
              className="size-12 object-contain"
            />
            <span className="text-base-content capitalize">
              {entry.name}
            </span>
          </div>
        ))}
      </div>
    </main>
  )
}

export default HistoryPage
