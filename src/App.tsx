import { useState } from 'react'

export default function App() {
  const [count, setCount] = useState(0)

  function increment() {
    setCount(count + 1)
  }

  return (
    <main>
      <p>Teller: {count}</p>
      {count === 0 && <p>Telleren står på null.</p>}
      <p>{count < 0 ? 'Minus' : count > 0 ? 'Pluss' : 'Null'}</p>
      <button onClick={increment}>+1</button>
      <button onClick={() => setCount(count - 1)}>-1</button>
      <button onClick={() => setCount(0)}>Nullstill</button>
    </main>
  )
}