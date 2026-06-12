import { useState } from "react"

interface HistoryEntry {
  id: number
  name: string
  sprite: string
  visitedAt: number
}

function HistoryPage() {
  const [history, setHistory] = useState<HistoryEntry[]>(
    () => JSON.parse(localStorage.getItem("pokedex-history") || "[]"),
  )

  function handleClear() {
    localStorage.removeItem("pokedex-history")
    setHistory([])
  }

  return (
    <main className="mx-auto max-w-2xl px-4 py-8">
      <div className="mb-8 flex items-center justify-between">
        <h1 className="text-2xl font-bold text-base-content sm:text-3xl">
          Historial
        </h1>
        {history.length > 0 && (
          <button onClick={handleClear} className="btn btn-ghost btn-sm">
            Limpiar historial
          </button>
        )}
      </div>

      {history.length === 0 ? (
        <p className="text-base-content/50">No hay Pokémon visitados</p>
      ) : (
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
              <span className="capitalize text-base-content">
                {entry.name}
              </span>
            </div>
          ))}
        </div>
      )}
    </main>
  )
}

export default HistoryPage
