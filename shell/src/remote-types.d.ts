declare module 'mfeDetail/DetailPage' {
  import type { FC } from 'react'
  interface DetailPageProps {
    pokemonId?: string | number
    onBack?: () => void
  }
  const DetailPage: FC<DetailPageProps>
  export default DetailPage
}
