import React from 'react'
import CarCard from './CarCard'
import Loader from './Loader'
import ErrorMessage from './ErrorMessage'

export default function CarGrid({ cars, loading, error }) {
  if (loading) return <Loader />
  if (error) return <ErrorMessage message={error} />

  return (
    <section id="models" className="car-grid">
      {cars.map((c) => (
        <CarCard key={c.id} car={c} />
      ))}
    </section>
  )
}
