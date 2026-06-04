import React from 'react'
import ProductCard from './ProductCard'

export default function ProductList({ products, loading, error }) {
  if (loading) return <div className="spinner">Loading...</div>
  if (error) return <div className="error">Error: {error}</div>

  return (
    <section className="product-grid">
      {products.map((p) => (
        <ProductCard key={p.id} product={p} />
      ))}
    </section>
  )
}
