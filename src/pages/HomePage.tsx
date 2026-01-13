import React, { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import SearchBar from '../components/SearchBar'
import MasonryGrid from '../components/MasonryGrid'
import SaveToCollectionModal from '../components/SaveToCollectionModal'
import { useInfiniteScroll } from '../hooks/useInfiniteScroll'
import { useAuth } from '../hooks/useAuth'
import { InspoImage } from '../types'
import { imageAPI } from '../services/api'

const HomePage: React.FC = () => {
  const { isAuthenticated } = useAuth()
  const [images, setImages] = useState<InspoImage[]>([])
  const [loading, setLoading] = useState(false)
  const [page, setPage] = useState(0)
  const [hasMore, setHasMore] = useState(true)
  const [searchQuery, setSearchQuery] = useState('')
  const [searchTags, setSearchTags] = useState<string[]>([])
  const [selectedImageForSave, setSelectedImageForSave] = useState<string | null>(null)

  const loadImages = async () => {
    if (loading) return

    setLoading(true)
    try {
      const hasFilters = searchQuery || searchTags.length > 0
      const response = hasFilters
        ? await imageAPI.searchImages({
            query: searchQuery,
            tags: searchTags
          }, page)
        : await imageAPI.getImages(page)

      const newImages = response.content || []
      setImages(prev => [...prev, ...newImages])
      setPage(prev => prev + 1)
      setHasMore(!response.last)
    } catch (error) {
      console.error('Error loading images:', error)
      setHasMore(false)
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    loadImages()
  }, [])

  const { loadMoreRef } = useInfiniteScroll({
    loading,
    hasMore,
    onLoadMore: loadImages
  })

  const handleSearch = async (query: string, tags: string[]) => {
    setSearchQuery(query)
    setSearchTags(tags)
    setImages([])
    setPage(0)
    setHasMore(true)

    setLoading(true)
    try {
      const hasFilters = query || tags.length > 0
      const response = hasFilters
        ? await imageAPI.searchImages({
            query: query,
            tags: tags
          }, 0)
        : await imageAPI.getImages(0)

      const newImages = response.content || []
      setImages(newImages)
      setPage(1)
      setHasMore(!response.last)
    } catch (error) {
      console.error('Error searching images:', error)
      setHasMore(false)
    } finally {
      setLoading(false)
    }
  }

  const handleImageClick = (image: InspoImage) => {
    console.log('Image clicked:', image)
  }

  const handleSaveToggle = async (imageId: string) => {
    if (!isAuthenticated) {
      window.location.href = '/login'
      return
    }

    setSelectedImageForSave(imageId)
  }

  const handleSavedToCollection = () => {
    if (selectedImageForSave) {
      setImages(prev =>
        prev.map(img =>
          img.id === selectedImageForSave
            ? { ...img, isSaved: true, savedCount: img.savedCount + 1 }
            : img
        )
      )
    }
  }

  return (
    <>
      <main style={{ paddingTop: '40px', paddingBottom: '80px' }}>
        {/* Save to Collection Modal */}
        <AnimatePresence>
          {selectedImageForSave && (
            <SaveToCollectionModal
              imageId={selectedImageForSave}
              onClose={() => setSelectedImageForSave(null)}
              onSaved={handleSavedToCollection}
            />
          )}
        </AnimatePresence>

        <div style={{ marginBottom: '48px', padding: '0 24px' }}>
          <SearchBar onSearch={handleSearch} />
        </div>

        <AnimatePresence>
          {images.length > 0 && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
            >
              <MasonryGrid
                images={images}
                onImageClick={handleImageClick}
                onSaveToggle={handleSaveToggle}
              />
            </motion.div>
          )}
        </AnimatePresence>

        <div ref={loadMoreRef} style={{ height: '20px', margin: '40px 0' }} />

        {loading && (
          <div
            style={{
              display: 'flex',
              justifyContent: 'center',
              padding: '40px'
            }}
          >
            <motion.div
              animate={{
                rotate: 360
              }}
              transition={{
                duration: 1,
                repeat: Infinity,
                ease: 'linear'
              }}
              style={{
                width: '40px',
                height: '40px',
                border: '3px solid #F5E6E3',
                borderTopColor: '#E8C4BC',
                borderRadius: '50%'
              }}
            />
          </div>
        )}

        {!hasMore && images.length > 0 && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            style={{
              textAlign: 'center',
              padding: '40px',
              color: '#A89088',
              fontSize: '14px'
            }}
          >
            You've reached the end
          </motion.div>
        )}
      </main>
    </>
  )
}

export default HomePage
