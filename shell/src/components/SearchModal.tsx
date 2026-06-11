import { useState, useEffect, useRef } from "react"
import type { PokemonEntry } from "../api/pokemon"
import { usePokemonList, usePokemonSearch } from "../api/pokemon"
import PokemonCard from "./PokemonCard"

interface SearchModalProps {
  isOpen: boolean
  onClose: () => void
  onSelectPokemon: (pokemon: PokemonEntry) => void
}

function SearchModal({ isOpen, onClose, onSelectPokemon }: SearchModalProps) {
  const [query, setQuery] = useState("")
  const [debouncedQuery, setDebouncedQuery] = useState("")
  const [offset, setOffset] = useState(0)
  const [allPokemon, setAllPokemon] = useState<PokemonEntry[]>([])
  const [hasMore, setHasMore] = useState(true)
  const sentinelRef = useRef<HTMLDivElement>(null)
  const inputRef = useRef<HTMLInputElement>(null)

  const showList = !debouncedQuery
  const { data: page, isFetching } = usePokemonList(offset, showList)

  const { data: searchResult, isFetching: isSearching, isFetched: isSearchFetched } =
    usePokemonSearch(debouncedQuery)

  useEffect(() => {
    if (isOpen) {
      setQuery("")
      setDebouncedQuery("")
      setAllPokemon([])
      setOffset(0)
      setHasMore(true)
      setTimeout(() => inputRef.current?.focus(), 100)
    }
  }, [isOpen])

  useEffect(() => {
    if (page && showList) {
      setAllPokemon((prev) => {
        const existingIds = new Set(prev.map((p) => p.id))
        const newItems = page.filter((p) => !existingIds.has(p.id))
        return [...prev, ...newItems]
      })
      if (page.length < 30) {
        setHasMore(false)
      }
    }
  }, [page, showList])

  useEffect(() => {
    const timer = setTimeout(() => {
      setDebouncedQuery(query.trim().toLowerCase())
    }, 300)
    return () => clearTimeout(timer)
  }, [query])

  useEffect(() => {
    if (!showList || !hasMore || isFetching) return

    const sentinel = sentinelRef.current
    if (!sentinel) return

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting) {
          setOffset((prev) => prev + 30)
        }
      },
      { rootMargin: "200px" },
    )

    observer.observe(sentinel)
    return () => observer.disconnect()
  }, [showList, hasMore, isFetching])

  function handlePokemonClick(pokemon: PokemonEntry) {
    onSelectPokemon(pokemon)
    onClose()
  }

  const showNotFound =
    debouncedQuery && isSearchFetched && !searchResult && !isSearching

  return (
    <div
      className={`fixed inset-0 z-50 flex flex-col bg-base-100 ${
        isOpen ? "" : "hidden"
      }`}
    >
      <div className="shrink-0 flex items-center gap-3 p-4 border-b border-base-200">
        <input
          ref={inputRef}
          type="text"
          placeholder="Buscar Pokémon..."
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          className="input input-bordered w-full"
        />
        <button onClick={onClose} className="btn btn-ghost btn-square">
          <svg
            xmlns="http://www.w3.org/2000/svg"
            className="size-6"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M6 18L18 6M6 6l12 12"
            />
          </svg>
        </button>
      </div>

      <div className="flex-1 overflow-y-auto p-4">
        {isFetching && allPokemon.length === 0 && showList && (
          <div className="flex items-center justify-center h-full">
            <span className="loading loading-spinner loading-lg" />
          </div>
        )}

        {showList && allPokemon.length > 0 && (
          <>
            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-3">
              {allPokemon.map((pokemon) => (
                <PokemonCard
                  key={pokemon.id}
                  pokemon={pokemon}
                  onClick={() => handlePokemonClick(pokemon)}
                />
              ))}
            </div>
            {isFetching && (
              <div className="flex justify-center py-4">
                <span className="loading loading-spinner" />
              </div>
            )}
            {hasMore && <div ref={sentinelRef} className="h-4" />}
          </>
        )}

        {debouncedQuery && !isSearching && searchResult && (
          <div className="flex justify-center pt-8">
            <div className="w-48">
              <PokemonCard
                pokemon={searchResult}
                onClick={() => handlePokemonClick(searchResult)}
              />
            </div>
          </div>
        )}

        {isSearching && (
          <div className="flex items-center justify-center h-full">
            <span className="loading loading-spinner loading-lg" />
          </div>
        )}

        {showNotFound && (
          <div className="flex items-center justify-center h-full">
            <p className="text-xl font-semibold text-base-content/50">
              No encontrado
            </p>
          </div>
        )}
      </div>
    </div>
  )
}

export default SearchModal
