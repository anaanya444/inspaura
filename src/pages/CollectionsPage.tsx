import React, { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { useAuth } from '../hooks/useAuth'
import { Collection } from '../types'
import { collectionAPI } from '../services/api'

const CollectionsPage: React.FC = () => {
  const { user } = useAuth()
  const [collections, setCollections] = useState<Collection[]>([])
  const [isLoading, setIsLoading] = useState(true)
  const [showCreateModal, setShowCreateModal] = useState(false)
  const [newCollectionName, setNewCollectionName] = useState('')
  const [newCollectionDescription, setNewCollectionDescription] = useState('')
  const [isCreating, setIsCreating] = useState(false)

  const loadCollections = async () => {
    try {
      setIsLoading(true)
      const data = await collectionAPI.getCollections()
      setCollections(data)
    } catch (error) {
      console.error('Failed to load collections:', error)
    } finally {
      setIsLoading(false)
    }
  }

  useEffect(() => {
    loadCollections()
  }, [])

  const handleCreateCollection = async () => {
    if (!newCollectionName.trim()) return

    try {
      setIsCreating(true)
      await collectionAPI.createCollection(newCollectionName, newCollectionDescription || undefined)
      setShowCreateModal(false)
      setNewCollectionName('')
      setNewCollectionDescription('')
      loadCollections() // Reload collections
    } catch (error) {
      console.error('Failed to create collection:', error)
    } finally {
      setIsCreating(false)
    }
  }

  return (
    <div style={{ minHeight: '100vh', backgroundColor: '#FFF8F5', paddingTop: '40px', paddingBottom: '80px' }}>
      <div style={{ maxWidth: '1200px', margin: '0 auto', padding: '0 24px' }}>
        {/* Header Section */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          style={{ marginBottom: '48px' }}
        >
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '12px' }}>
            <h1 style={{
              fontSize: '36px',
              fontWeight: 700,
              color: '#2D2424',
              fontFamily: "'Playfair Display', serif",
              margin: 0
            }}>
              My Collections
            </h1>
            <motion.button
              onClick={() => setShowCreateModal(true)}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              style={{
                padding: '12px 24px',
                borderRadius: '16px',
                background: 'linear-gradient(135deg, #E8C4BC 0%, #D4A89F 100%)',
                color: '#FFFFFF',
                fontSize: '15px',
                fontWeight: 600,
                border: 'none',
                cursor: 'pointer',
                boxShadow: '0 4px 16px rgba(232, 196, 188, 0.4)',
                display: 'flex',
                alignItems: 'center',
                gap: '8px'
              }}
            >
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <line x1="12" y1="5" x2="12" y2="19" />
                <line x1="5" y1="12" x2="19" y2="12" />
              </svg>
              Create Collection
            </motion.button>
          </div>
          <p style={{ fontSize: '16px', color: '#A89088', margin: 0 }}>
            Organize your saved inspiration into collections
          </p>
        </motion.div>

        {/* Loading State */}
        {isLoading && (
          <div style={{ display: 'flex', justifyContent: 'center', padding: '80px 0' }}>
            <motion.div
              animate={{ rotate: 360 }}
              transition={{ duration: 1, repeat: Infinity, ease: 'linear' }}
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

        {/* Collections Grid */}
        {!isLoading && collections.length === 0 && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            style={{
              textAlign: 'center',
              padding: '80px 24px',
              background: 'rgba(255, 255, 255, 0.6)',
              borderRadius: '24px',
              border: '2px dashed #E8DDD9'
            }}
          >
            <div style={{
              width: '80px',
              height: '80px',
              borderRadius: '50%',
              background: 'linear-gradient(135deg, #F5E6E3 0%, #E8DDD9 100%)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              margin: '0 auto 24px'
            }}>
              <svg width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="#A89088" strokeWidth="2">
                <rect x="3" y="3" width="7" height="7" />
                <rect x="14" y="3" width="7" height="7" />
                <rect x="14" y="14" width="7" height="7" />
                <rect x="3" y="14" width="7" height="7" />
              </svg>
            </div>
            <h3 style={{ fontSize: '24px', fontWeight: 600, color: '#2D2424', margin: '0 0 12px' }}>
              No collections yet
            </h3>
            <p style={{ fontSize: '16px', color: '#A89088', margin: '0 0 32px' }}>
              Create your first collection to start organizing your inspiration
            </p>
            <motion.button
              onClick={() => setShowCreateModal(true)}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              style={{
                padding: '14px 32px',
                borderRadius: '16px',
                background: 'linear-gradient(135deg, #E8C4BC 0%, #D4A89F 100%)',
                color: '#FFFFFF',
                fontSize: '16px',
                fontWeight: 600,
                border: 'none',
                cursor: 'pointer',
                boxShadow: '0 4px 16px rgba(232, 196, 188, 0.4)'
              }}
            >
              Create Your First Collection
            </motion.button>
          </motion.div>
        )}

        {!isLoading && collections.length > 0 && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fill, minmax(320px, 1fr))',
              gap: '24px'
            }}
          >
            {collections.map((collection, index) => (
              <motion.div
                key={collection.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
                whileHover={{ y: -4 }}
                style={{
                  background: '#FFFFFF',
                  borderRadius: '20px',
                  overflow: 'hidden',
                  boxShadow: '0 4px 20px rgba(0, 0, 0, 0.06)',
                  cursor: 'pointer',
                  border: '1px solid #F5E6E3',
                  transition: 'all 0.3s ease'
                }}
              >
                {/* Cover Image Area */}
                <div style={{
                  height: '200px',
                  background: 'linear-gradient(135deg, #F5E6E3 0%, #E8DDD9 100%)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  position: 'relative'
                }}>
                  {collection.coverImages.length === 0 ? (
                    <svg width="64" height="64" viewBox="0 0 24 24" fill="none" stroke="#A89088" strokeWidth="1.5">
                      <rect x="3" y="3" width="7" height="7" />
                      <rect x="14" y="3" width="7" height="7" />
                      <rect x="14" y="14" width="7" height="7" />
                      <rect x="3" y="14" width="7" height="7" />
                    </svg>
                  ) : (
                    <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '2px', width: '100%', height: '100%' }}>
                      {collection.coverImages.slice(0, 4).map((img, i) => (
                        <div key={i} style={{
                          backgroundImage: `url(${img})`,
                          backgroundSize: 'cover',
                          backgroundPosition: 'center'
                        }} />
                      ))}
                    </div>
                  )}
                  <div style={{
                    position: 'absolute',
                    bottom: '12px',
                    right: '12px',
                    padding: '6px 12px',
                    borderRadius: '12px',
                    background: 'rgba(255, 255, 255, 0.95)',
                    backdropFilter: 'blur(10px)',
                    fontSize: '13px',
                    fontWeight: 600,
                    color: '#2D2424',
                    boxShadow: '0 2px 8px rgba(0, 0, 0, 0.1)'
                  }}>
                    {collection.imageCount} {collection.imageCount === 1 ? 'image' : 'images'}
                  </div>
                </div>

                {/* Collection Info */}
                <div style={{ padding: '20px' }}>
                  <h3 style={{
                    fontSize: '20px',
                    fontWeight: 600,
                    color: '#2D2424',
                    margin: '0 0 8px',
                    fontFamily: "'Playfair Display', serif"
                  }}>
                    {collection.name}
                  </h3>
                  {collection.description && (
                    <p style={{
                      fontSize: '14px',
                      color: '#A89088',
                      margin: '0 0 16px',
                      lineHeight: '1.5',
                      display: '-webkit-box',
                      WebkitLineClamp: 2,
                      WebkitBoxOrient: 'vertical',
                      overflow: 'hidden'
                    }}>
                      {collection.description}
                    </p>
                  )}
                  <div style={{
                    fontSize: '13px',
                    color: '#A89088',
                    paddingTop: '12px',
                    borderTop: '1px solid #F5E6E3'
                  }}>
                    Updated {new Date(collection.updatedAt).toLocaleDateString('en-US', { month: 'short', day: 'numeric' })}
                  </div>
                </div>
              </motion.div>
            ))}
          </motion.div>
        )}
      </div>

      {/* Create Collection Modal */}
      <AnimatePresence>
        {showCreateModal && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setShowCreateModal(false)}
              style={{
                position: 'fixed',
                top: 0,
                left: 0,
                right: 0,
                bottom: 0,
                backgroundColor: 'rgba(0, 0, 0, 0.5)',
                backdropFilter: 'blur(4px)',
                zIndex: 1000,
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                padding: '24px'
              }}
            />
            <motion.div
              initial={{ opacity: 0, scale: 0.9, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.9, y: 20 }}
              onClick={(e) => e.stopPropagation()}
              style={{
                position: 'fixed',
                top: '50%',
                left: '50%',
                transform: 'translate(-50%, -50%)',
                width: '100%',
                maxWidth: '500px',
                background: '#FFFFFF',
                borderRadius: '24px',
                padding: '32px',
                boxShadow: '0 20px 60px rgba(0, 0, 0, 0.3)',
                zIndex: 1001
              }}
            >
              <h2 style={{
                fontSize: '28px',
                fontWeight: 700,
                color: '#2D2424',
                fontFamily: "'Playfair Display', serif",
                margin: '0 0 8px'
              }}>
                Create Collection
              </h2>
              <p style={{ fontSize: '15px', color: '#A89088', margin: '0 0 32px' }}>
                Organize your saved images into a new collection
              </p>

              <div style={{ marginBottom: '20px' }}>
                <label style={{
                  display: 'block',
                  fontSize: '14px',
                  fontWeight: 600,
                  color: '#2D2424',
                  marginBottom: '8px'
                }}>
                  Collection Name
                </label>
                <input
                  type="text"
                  value={newCollectionName}
                  onChange={(e) => setNewCollectionName(e.target.value)}
                  placeholder="e.g., UI Inspiration"
                  autoFocus
                  style={{
                    width: '100%',
                    padding: '14px 18px',
                    fontSize: '15px',
                    border: '2px solid #E8DDD9',
                    borderRadius: '12px',
                    outline: 'none',
                    transition: 'all 0.3s ease',
                    backgroundColor: '#FFFFFF',
                    color: '#2D2424',
                    fontFamily: 'inherit',
                    boxSizing: 'border-box'
                  }}
                  onFocus={(e) => {
                    e.target.style.borderColor = '#E8C4BC'
                    e.target.style.boxShadow = '0 0 0 4px rgba(232, 196, 188, 0.1)'
                  }}
                  onBlur={(e) => {
                    e.target.style.borderColor = '#E8DDD9'
                    e.target.style.boxShadow = 'none'
                  }}
                />
              </div>

              <div style={{ marginBottom: '32px' }}>
                <label style={{
                  display: 'block',
                  fontSize: '14px',
                  fontWeight: 600,
                  color: '#2D2424',
                  marginBottom: '8px'
                }}>
                  Description (optional)
                </label>
                <textarea
                  value={newCollectionDescription}
                  onChange={(e) => setNewCollectionDescription(e.target.value)}
                  placeholder="Add a description for this collection..."
                  rows={3}
                  style={{
                    width: '100%',
                    padding: '14px 18px',
                    fontSize: '15px',
                    border: '2px solid #E8DDD9',
                    borderRadius: '12px',
                    outline: 'none',
                    transition: 'all 0.3s ease',
                    backgroundColor: '#FFFFFF',
                    color: '#2D2424',
                    fontFamily: 'inherit',
                    boxSizing: 'border-box',
                    resize: 'vertical'
                  }}
                  onFocus={(e) => {
                    e.target.style.borderColor = '#E8C4BC'
                    e.target.style.boxShadow = '0 0 0 4px rgba(232, 196, 188, 0.1)'
                  }}
                  onBlur={(e) => {
                    e.target.style.borderColor = '#E8DDD9'
                    e.target.style.boxShadow = 'none'
                  }}
                />
              </div>

              <div style={{ display: 'flex', gap: '12px', justifyContent: 'flex-end' }}>
                <motion.button
                  onClick={() => setShowCreateModal(false)}
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  style={{
                    padding: '12px 24px',
                    borderRadius: '12px',
                    background: '#F5E6E3',
                    color: '#5A4842',
                    fontSize: '15px',
                    fontWeight: 600,
                    border: 'none',
                    cursor: 'pointer'
                  }}
                >
                  Cancel
                </motion.button>
                <motion.button
                  onClick={handleCreateCollection}
                  disabled={!newCollectionName.trim() || isCreating}
                  whileHover={{ scale: (newCollectionName.trim() && !isCreating) ? 1.02 : 1 }}
                  whileTap={{ scale: (newCollectionName.trim() && !isCreating) ? 0.98 : 1 }}
                  style={{
                    padding: '12px 24px',
                    borderRadius: '12px',
                    background: (newCollectionName.trim() && !isCreating)
                      ? 'linear-gradient(135deg, #E8C4BC 0%, #D4A89F 100%)'
                      : '#E8DDD9',
                    color: '#FFFFFF',
                    fontSize: '15px',
                    fontWeight: 600,
                    border: 'none',
                    cursor: (newCollectionName.trim() && !isCreating) ? 'pointer' : 'not-allowed',
                    boxShadow: (newCollectionName.trim() && !isCreating) ? '0 4px 16px rgba(232, 196, 188, 0.4)' : 'none',
                    display: 'flex',
                    alignItems: 'center',
                    gap: '8px'
                  }}
                >
                  {isCreating ? (
                    <>
                      <motion.div
                        animate={{ rotate: 360 }}
                        transition={{ duration: 1, repeat: Infinity, ease: 'linear' }}
                        style={{
                          width: '16px',
                          height: '16px',
                          border: '2px solid rgba(255, 255, 255, 0.3)',
                          borderTopColor: '#FFFFFF',
                          borderRadius: '50%'
                        }}
                      />
                      Creating...
                    </>
                  ) : (
                    'Create Collection'
                  )}
                </motion.button>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </div>
  )
}

export default CollectionsPage
