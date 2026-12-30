import { useContext } from 'react'
import heroImg from './assets/hero.png'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import './App.css'
import {UserContext} from './context/User'
function App() {

  const {count, setCount} = useContext(UserContext)

  // console.log(counterState)
  return (
    <div>
      <h1> {count}  </h1>
      <button onClick={()=>setCount(count+1)}>increment: {count}</button>
    </div>
  )
}

export default App
