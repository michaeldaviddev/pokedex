declare module 'mfeDetail/DetailPage' {
  import type { FC } from 'react'
  interface DetailPageProps {
    pokemonId?: string | number
    onBack?: () => void
    onPokemonView?: (name: string) => void
  }
  const DetailPage: FC<DetailPageProps>
  export default DetailPage
}

declare module 'mfeHistory/HistoryPage' {
  const HistoryPage: () => JSX.Element
  export default HistoryPage
}
