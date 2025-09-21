import { useState } from 'react'
import buttonclick from './Events.jsx' 


import './App.css'

function App() {
  const [message, setmessage] = useState("click a button")
  const hiievent=() => {setmessage("hii button clicked")}
  const byeevent=() => {setmessage("bye button clicked")}

  return (
    <>
      <div>
        <h1>button click events</h1>
        <h3>{message}</h3>
        <button onClick={hiievent}>sayhii</button>
        <button onClick={byeevent}>bye</button>
        <button onClick={helloevent}>hello</button>
      </div>
      
    </>
  )
}

export default App
