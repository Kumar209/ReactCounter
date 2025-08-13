import React from 'react'
import './App.css'
import ClassCounter from './Components/ClassCounter'
import FunctionalCounter from './Components/FunctionalCounter'  

function App() {

  return (
    <>
     <div className="App">
      <header className="App-header">
        <h1>Assignment-2 Counter Application</h1>
      </header>
      <main className="counters-container">
        <ClassCounter />
        <FunctionalCounter />
      </main>
     </div>
    </>
  )
}

export default App
