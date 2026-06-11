import type { PokemonEntry } from "../api/pokemon"
import { SPRITE_BASE } from "../api/pokemon"

function PokemonCard({
  pokemon,
  onClick,
}: {
  pokemon: PokemonEntry
  onClick?: () => void
}) {
  return (
    <div
      onClick={onClick}
      className="group relative flex flex-col items-center rounded-2xl bg-base-200/50 p-3 transition-all duration-200 hover:bg-base-200 hover:shadow-lg hover:-translate-y-1 cursor-pointer"
    >
      <div className="size-24 flex items-center justify-center mb-2">
        <img
          src={`${SPRITE_BASE}/${pokemon.id}.png`}
          alt={pokemon.name}
          className="size-full object-contain drop-shadow-md transition-transform duration-200 group-hover:scale-110"
          loading="lazy"
        />
      </div>
      <span className="text-xs font-semibold text-base-content/70 text-center capitalize">
        {pokemon.name}
      </span>
    </div>
  )
}

export default PokemonCard
