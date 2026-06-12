import { useState } from "react"
import { Outlet, useNavigate } from "react-router"
import type { PokemonEntry } from "../api/pokemon"
import Header from "../components/Header"
import SearchModal from "../components/SearchModal"
import Toast from "../components/Toast"

function MainLayout() {
  const navigate = useNavigate()
  const [isSearchOpen, setIsSearchOpen] = useState(false)

  function handleSelectPokemon(pokemon: PokemonEntry) {
    navigate(`/pokemon/${pokemon.id}`)
    setIsSearchOpen(false)
  }

  return (
    <div className="min-h-screen bg-base-100">
      <Header onSearchClick={() => setIsSearchOpen(true)} />
      <Outlet />
      <SearchModal
        isOpen={isSearchOpen}
        onClose={() => setIsSearchOpen(false)}
        onSelectPokemon={handleSelectPokemon}
      />
      <Toast />
    </div>
  )
}

export default MainLayout
