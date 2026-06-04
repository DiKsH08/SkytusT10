import { useState, useEffect } from 'react'
import { getProducts } from '../services/productService'

export default function useProducts() {
  const [products, setProducts] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)

  useEffect(() => {
    let mounted = true

    const fetchData = async () => {
      try {
        const data = await getProducts()
        if (!mounted) return
        setProducts(data)
        setError(null)
      } catch (err) {
        if (!mounted) return
        setError(err.message || 'Failed to fetch products')
      } finally {
        if (!mounted) return
        setLoading(false)
      }
    }

    fetchData()

    return () => {
      mounted = false
    }
  }, [])

  return { products, loading, error }
}
