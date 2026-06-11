import { useQuery } from "@tanstack/react-query"

export interface PokemonEntry {
  id: number
  name: string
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
