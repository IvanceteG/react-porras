import { useEffect, useState } from 'react'
import './App.css'

function App() {
  const [porras, setPorras] = useState([])

  async function LeerPorras() {
    const rutaPorras = await fetch("https://api-porras-h31f.onrender.com/api/porras")   
    const datos = await rutaPorras.json();
    setPorras(datos.porra)
  }

  useEffect(() => {
    console.log('useEffect funcional')
    LeerPorras()
  }, [])
  return (
    <div>
      <h1>Porras del Atletico vs FC Barcelona</h1>
      {porras.map((porra) => (
        <p key={porra.email}>{porra.email}: {porra.porra}</p>
      ))}
    </div>
  )
}

export default App
