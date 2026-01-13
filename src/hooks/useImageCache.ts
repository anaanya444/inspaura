import { useState, useEffect } from 'react'

interface CacheEntry {
  data: any
  timestamp: number
}

const CACHE_DURATION = 5 * 60 * 1000 // 5 minutes

class ImageCache {
  private cache: Map<string, CacheEntry> = new Map()

  set(key: string, data: any) {
    this.cache.set(key, {
      data,
      timestamp: Date.now()
    })
  }

  get(key: string): any | null {
    const entry = this.cache.get(key)
    if (!entry) return null

    const isExpired = Date.now() - entry.timestamp > CACHE_DURATION
    if (isExpired) {
      this.cache.delete(key)
      return null
    }

    return entry.data
  }

  clear() {
    this.cache.clear()
  }

  has(key: string): boolean {
    return this.cache.has(key) && this.get(key) !== null
  }
}

export const imageCache = new ImageCache()

export const useImageCache = <T>(key: string, fetcher: () => Promise<T>) => {
  const [data, setData] = useState<T | null>(imageCache.get(key))
  const [loading, setLoading] = useState(!imageCache.has(key))
  const [error, setError] = useState<Error | null>(null)

  useEffect(() => {
    const fetchData = async () => {
      if (imageCache.has(key)) {
        setData(imageCache.get(key))
        setLoading(false)
        return
      }

      try {
        setLoading(true)
        const result = await fetcher()
        imageCache.set(key, result)
        setData(result)
        setError(null)
      } catch (err) {
        setError(err as Error)
      } finally {
        setLoading(false)
      }
    }

    fetchData()
  }, [key])

  return { data, loading, error }
}
