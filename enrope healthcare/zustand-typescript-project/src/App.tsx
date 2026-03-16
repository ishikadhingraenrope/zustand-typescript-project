
import './App.css'
import { useCounterStore } from '../src/store/store'
function App() {
const count = useCounterStore((state)=> state.count)
const increment = useCounterStore((state)=> state.increment)
const decrement = useCounterStore((state)=> state.decrement)
const reset = useCounterStore((state)=>state.reset)
  return (
    <>
<div>
  <h1>Count: {count}</h1>
  <button onClick={increment}>Increment</button>
  <button onClick={decrement}>Decrement</button>
  <button onClick={reset}>Reset</button>
</div>
    </>
  )
}

export default App
