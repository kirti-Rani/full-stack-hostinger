import { useState, useEffect } from 'react'
import './App.css'

function App() {
  const [message, setmessage] = useState("")

  useEffect(()=>{fetch('http://localhost:3000/api/message')
    .then((res)=>res.json())
    .then((data)=>setmessage(data.message))
    .catch((err)=>console.log(err))
  },[]

  )

  return (
    <>
    <h1>welcome kirti</h1>
    <h2>DATA {message}</h2>
    
    </>
  )
}

export default App
