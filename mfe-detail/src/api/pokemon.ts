import { useQuery } from "@tanstack/react-query"

export interface PokemonDetail {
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
  types: Array<{
    slot: number
    type: {
      name: string
    }
  }>
}

export function usePokemonDetail(id: string | number | undefined) {
  return useQuery({
    queryKey: ["pokemon", "detail", id],
    queryFn: async () => {
      const res = await fetch(`https://pokeapi.co/api/v2/pokemon/${id}`)
      if (!res.ok) {
        if (res.status === 404) return null
        throw new Error(`Error fetching pokemon ${id}`)
      }
      return res.json() as Promise<PokemonDetail>
    },
    enabled: id !== undefined && id !== "",
    staleTime: Infinity,
    retry: false,
  })
}
