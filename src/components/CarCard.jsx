import React from 'react'

export default function CarCard({ car }) {
  return (
    <article className="car-card">
      <img
        src={car.img}
        alt={car.name}
        className="car-image"
        onError={(e) => { e.target.src = "https://via.placeholder.com/400x250?text=BMW"; }}
      />

      <div className="car-body">
        <div className="car-row">
          <h3 className="car-name">{car.name}</h3>
          <span className="series-badge">{car.series}</span>
        </div>

        <div className="car-meta">
          <span className="hp">{car.hp} HP</span>
          <span className="price">₹{car.price.toLocaleString('en-IN')}</span>
        </div>

        <div className="car-actions">
          <button className="explore">Explore</button>
        </div>
      </div>
    </article>
  )
}
