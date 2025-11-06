import React from 'react';
import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import SumComponent from './components/SumComponent'; // Import the SumComponent



function App() {
  const [count, setCount] = useState(0)

  return (
    <>
      <h1>JSX vs TSX</h1>
      <p>Let's try to understand the value of Typescript</p>
      <SumComponent /> {/* Use the SumComponent */}
    </>
  )
}

export default App
