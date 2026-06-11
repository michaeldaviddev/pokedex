function Header({ onSearchClick }: { onSearchClick?: () => void }) {
  return (
    <header className="sticky top-0 z-50 backdrop-blur-md bg-base-100/80 border-b border-base-200">
      <nav className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <span className="text-2xl sm:text-3xl font-bold text-base-content">
            Pokédex
          </span>
        </div>

        <div className="flex items-center gap-6">
          <button
            onClick={onSearchClick}
            className="btn btn-ghost btn-sm"
            aria-label="Buscar Pokémon"
          >
            Buscar
          </button>
          <a className="link link-hover text-sm font-medium text-base-content/70 hover:text-base-content transition-colors">
            Inicio
          </a>
          <a className="link link-hover text-sm font-medium text-base-content/70 hover:text-base-content transition-colors">
            Historial
          </a>
        </div>
      </nav>
    </header>
  )
}

export default Header
