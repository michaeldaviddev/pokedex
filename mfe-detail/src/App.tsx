import DetailPage from './pages/DetailPage'

function App() {
  return <DetailPage pokemonId="25" onBack={() => alert('back')} />
}

export default App
