import { useEffect, useRef, useCallback } from 'react'

interface UseInfiniteScrollProps {
  loading: boolean
  hasMore: boolean
  onLoadMore: () => void
  threshold?: number
}

export const useInfiniteScroll = ({
  loading,
  hasMore,
  onLoadMore,
  threshold = 0.8
}: UseInfiniteScrollProps) => {
  const observer = useRef<IntersectionObserver | null>(null)
  const loadMoreRef = useRef<HTMLDivElement | null>(null)

  const handleObserver = useCallback(
    (entries: IntersectionObserverEntry[]) => {
      const target = entries[0]
      if (target.isIntersecting && !loading && hasMore) {
        onLoadMore()
      }
    },
    [loading, hasMore, onLoadMore]
  )

  useEffect(() => {
    const options = {
      root: null,
      rootMargin: '100px',
      threshold
    }

    observer.current = new IntersectionObserver(handleObserver, options)

    if (loadMoreRef.current) {
      observer.current.observe(loadMoreRef.current)
    }

    return () => {
      if (observer.current) {
        observer.current.disconnect()
      }
    }
  }, [handleObserver, threshold])

  return { loadMoreRef }
}
