import { useState, useEffect } from 'react'
import { getCars } from '../services/bmwService'

export default function useBMW() {
  const [cars, setCars] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)

  useEffect(() => {
    let mounted = true

    const fetchCars = async () => {
      try {
        const data = await getCars()
        if (!mounted) return
        setCars(data)
        setError(null)
      } catch (err) {
        if (!mounted) return
        setError(err.message || 'Failed to load cars')
      } finally {
        if (!mounted) return
        setLoading(false)
      }
    }

    fetchCars()

    return () => { mounted = false }
  }, [])

  return { cars, loading, error }
}
