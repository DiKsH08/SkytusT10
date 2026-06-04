import React from 'react'
import './App.css'
import useBMW from './hooks/useBMW'
import Navbar from './components/Navbar'
import CarGrid from './components/CarGrid'

function App() {
  const { cars, loading, error } = useBMW()

  return (
    <div className="bmw-app">
      <Navbar />

      <main className="bmw-main">
        <header className="hero">
          <h1>BMW Showcase</h1>
          <p className="lead">Dark luxury collection — Performance & Elegance</p>
        </header>

        <CarGrid cars={cars} loading={loading} error={error} />
      </main>
    </div>
  )
}

export default App
