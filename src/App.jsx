import { useState } from 'react'
import LoginCard from './LoginCard.jsx'
import './App.css'

function App() {
  const [count, setCount] = useState(0)

  return (
    <>
      <LoginCard />
    </>
  )
}

export default App
