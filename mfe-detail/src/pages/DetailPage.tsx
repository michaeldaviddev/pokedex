interface DetailPageProps {
  pokemonId?: string | number
  onBack?: () => void
}

function DetailPage({ pokemonId, onBack }: Readonly<DetailPageProps>) {
  return (
    <main>
      <h1>Detalle de Pokemon</h1>
      <p>Pokemon ID: {pokemonId}</p>
      {onBack && <button onClick={onBack}>Back</button>}
    </main>
  )
}

export default DetailPage
