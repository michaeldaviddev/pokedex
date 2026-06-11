import { useQuery } from "@tanstack/react-query"

export interface PokemonEntry {
  id: number
  name: string
}

export interface PokemonSearchResult {
  id: number
  name: string
  sprites: {
    front_default: string
    other: {
      "official-artwork": {
        front_default: string
      }
    }
  }
}

interface PokeApiTypeResponse {
  pokemon: Array<{
    slot: number
    pokemon: {
      name: string
      url: string
    }
  }>
}

interface PokeApiListResponse {
  count: number
  next: string | null
  previous: string | null
  results: Array<{ name: string; url: string }>
}

export const SPRITE_BASE =
  "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon"

export const POKEMON_TYPES = [
  "normal",
  "fire",
  "water",
  "electric",
  "grass",
  "ice",
  "fighting",
  "poison",
  "ground",
  "flying",
  "psychic",
  "bug",
  "rock",
  "ghost",
  "dragon",
  "dark",
  "steel",
  "fairy",
]

async function fetchPokemonByType(type: string): Promise<PokemonEntry[]> {
  const res = await fetch(`https://pokeapi.co/api/v2/type/${type}`)
  if (!res.ok) throw new Error(`Error fetching type: ${type}`)
  const data: PokeApiTypeResponse = await res.json()
  return data.pokemon.slice(0, 10).map(({ pokemon }) => ({
    id: Number(pokemon.url.split("/").findLast(Boolean)),
    name: pokemon.name,
  }))
}

export function usePokemonByType(type: string) {
  return useQuery({
    queryKey: ["pokemon", "type", type],
    queryFn: () => fetchPokemonByType(type),
    staleTime: Infinity,
  })
}

export async function fetchPokemonList(offset = 0): Promise<PokemonEntry[]> {
  const res = await fetch(
    `https://pokeapi.co/api/v2/pokemon?limit=30&offset=${offset}`,
  )
  if (!res.ok) throw new Error("Error fetching pokemon list")
  const data: PokeApiListResponse = await res.json()
  return data.results.map(({ name, url }) => ({
    id: Number(url.split("/").findLast(Boolean)),
    name,
  }))
}

export async function fetchPokemonByName(
  name: string,
): Promise<PokemonEntry | null> {
  try {
    const res = await fetch(
      `https://pokeapi.co/api/v2/pokemon/${name.toLowerCase()}`,
    )
    if (!res.ok) {
      if (res.status === 404) return null
      throw new Error(`Error fetching pokemon: ${name}`)
    }
    const data: PokemonSearchResult = await res.json()
    return { id: data.id, name: data.name }
  } catch {
    return null
  }
}

export function usePokemonList(offset: number, enabled = true) {
  return useQuery({
    queryKey: ["pokemon", "list", offset],
    queryFn: () => fetchPokemonList(offset),
    staleTime: Infinity,
    enabled,
  })
}

export function usePokemonSearch(name: string) {
  return useQuery({
    queryKey: ["pokemon", "search", name],
    queryFn: () => fetchPokemonByName(name),
    enabled: name.length > 0,
    staleTime: Infinity,
    retry: false,
  })
}
