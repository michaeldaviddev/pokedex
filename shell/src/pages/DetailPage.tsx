import { useParams } from "react-router"

function DetailPage() {
  const { id } = useParams()

  return (
    <main>
      <h1>Detalle de Pokemon</h1>
      <p>Pokemon ID: {id}</p>
    </main>
  )
}

export default DetailPage
