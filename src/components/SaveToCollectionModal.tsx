import React, { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Collection } from '../types'
import { collectionAPI } from '../services/api'

interface SaveToCollectionModalProps {
  imageId: string
  onClose: () => void
  onSaved?: () => void
}

const SaveToCollectionModal: React.FC<SaveToCollectionModalProps> = ({ imageId, onClose, onSaved }) => {
  const [collections, setCollections] = useState<Collection[]>([])
  const [isLoading, setIsLoading] = useState(true)
  const [showCreateNew, setShowCreateNew] = useState(false)
  const [newCollectionName, setNewCollectionName] = useState('')
  const [newCollectionDescription, setNewCollectionDescription] = useState('')
  const [isCreating, setIsCreating] = useState(false)
  const [savingToCollection, setSavingToCollection] = useState<string | null>(null)

  useEffect(() => {
    loadCollections()
  }, [])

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

  const handleSaveToCollection = async (collectionId: string) => {
    try {
      setSavingToCollection(collectionId)
      await collectionAPI.addImageToCollection(collectionId, imageId)
      if (onSaved) onSaved()
      onClose()
    } catch (error) {
      console.error('Failed to save to collection:', error)
    } finally {
      setSavingToCollection(null)
    }
  }

  const handleCreateAndSave = async () => {
    if (!newCollectionName.trim()) return

    try {
      setIsCreating(true)
      console.log('Creating collection:', newCollectionName, newCollectionDescription)
      const newCollection = await collectionAPI.createCollection(
        newCollectionName,
        newCollectionDescription || undefined
      )
      console.log('Collection created:', newCollection)
      await collectionAPI.addImageToCollection(newCollection.id, imageId)
      console.log('Image added to collection')
      if (onSaved) onSaved()
      onClose()
    } catch (error: any) {
      console.error('Failed to create collection:', error)
      console.error('Error details:', error.response?.data)
      console.error('Error status:', error.response?.status)
      alert(`Failed to create collection: ${error.response?.data?.message || error.message}`)
    } finally {
      setIsCreating(false)
    }
  }

  return (
    <>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        onClick={onClose}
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
          maxHeight: '80vh',
          background: '#FFFFFF',
          borderRadius: '24px',
          boxShadow: '0 20px 60px rgba(0, 0, 0, 0.3)',
          zIndex: 1001,
          display: 'flex',
          flexDirection: 'column',
          overflow: 'hidden'
        }}
      >
        {/* Header */}
        <div style={{ padding: '32px 32px 24px', borderBottom: '1px solid #F5E6E3' }}>
          <h2 style={{
            fontSize: '28px',
            fontWeight: 700,
            color: '#2D2424',
            fontFamily: "'Playfair Display', serif",
            margin: '0 0 8px'
          }}>
            Save to Collection
          </h2>
          <p style={{ fontSize: '15px', color: '#A89088', margin: 0 }}>
            Choose a collection or create a new one
          </p>
        </div>

        {/* Content */}
        <div style={{ flex: 1, overflowY: 'auto', padding: '24px 32px' }}>
          {isLoading ? (
            <div style={{ display: 'flex', justifyContent: 'center', padding: '40px 0' }}>
              <motion.div
                animate={{ rotate: 360 }}
                transition={{ duration: 1, repeat: Infinity, ease: 'linear' }}
                style={{
                  width: '32px',
                  height: '32px',
                  border: '3px solid #F5E6E3',
                  borderTopColor: '#E8C4BC',
                  borderRadius: '50%'
                }}
              />
            </div>
          ) : (
            <>
              {!showCreateNew ? (
                <>
                  {/* Collections List */}
                  {collections.length > 0 ? (
                    <div style={{ display: 'flex', flexDirection: 'column', gap: '8px', marginBottom: '16px' }}>
                      {collections.map((collection) => (
                        <motion.button
                          key={collection.id}
                          onClick={() => handleSaveToCollection(collection.id)}
                          disabled={savingToCollection === collection.id}
                          whileHover={{ scale: 1.01, backgroundColor: '#FFF8F5' }}
                          whileTap={{ scale: 0.99 }}
                          style={{
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'space-between',
                            padding: '16px',
                            borderRadius: '12px',
                            border: '2px solid #F5E6E3',
                            background: '#FFFFFF',
                            cursor: savingToCollection === collection.id ? 'not-allowed' : 'pointer',
                            transition: 'all 0.2s ease',
                            textAlign: 'left'
                          }}
                        >
                          <div style={{ flex: 1 }}>
                            <div style={{
                              fontSize: '16px',
                              fontWeight: 600,
                              color: '#2D2424',
                              marginBottom: '4px'
                            }}>
                              {collection.name}
                            </div>
                            <div style={{ fontSize: '13px', color: '#A89088' }}>
                              {collection.imageCount} {collection.imageCount === 1 ? 'image' : 'images'}
                            </div>
                          </div>
                          {savingToCollection === collection.id ? (
                            <motion.div
                              animate={{ rotate: 360 }}
                              transition={{ duration: 1, repeat: Infinity, ease: 'linear' }}
                              style={{
                                width: '20px',
                                height: '20px',
                                border: '2px solid #F5E6E3',
                                borderTopColor: '#E8C4BC',
                                borderRadius: '50%'
                              }}
                            />
                          ) : (
                            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#E8C4BC" strokeWidth="2">
                              <path d="M9 18l6-6-6-6" />
                            </svg>
                          )}
                        </motion.button>
                      ))}
                    </div>
                  ) : (
                    <div style={{
                      textAlign: 'center',
                      padding: '40px 20px',
                      color: '#A89088',
                      fontSize: '15px'
                    }}>
                      No collections yet. Create your first one!
                    </div>
                  )}

                  {/* Create New Button */}
                  <motion.button
                    onClick={() => setShowCreateNew(true)}
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                    style={{
                      width: '100%',
                      padding: '16px',
                      borderRadius: '12px',
                      border: '2px dashed #E8C4BC',
                      background: 'rgba(232, 196, 188, 0.05)',
                      color: '#E8C4BC',
                      fontSize: '15px',
                      fontWeight: 600,
                      cursor: 'pointer',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      gap: '8px',
                      transition: 'all 0.2s ease'
                    }}
                  >
                    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                      <line x1="12" y1="5" x2="12" y2="19" />
                      <line x1="5" y1="12" x2="19" y2="12" />
                    </svg>
                    Create New Collection
                  </motion.button>
                </>
              ) : (
                /* Create New Collection Form */
                <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
                  <div>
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

                  <div>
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
                      placeholder="Add a description..."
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

                  <div style={{ display: 'flex', gap: '12px' }}>
                    <motion.button
                      onClick={() => {
                        setShowCreateNew(false)
                        setNewCollectionName('')
                        setNewCollectionDescription('')
                      }}
                      whileHover={{ scale: 1.02 }}
                      whileTap={{ scale: 0.98 }}
                      style={{
                        flex: 1,
                        padding: '12px',
                        borderRadius: '12px',
                        background: '#F5E6E3',
                        color: '#5A4842',
                        fontSize: '15px',
                        fontWeight: 600,
                        border: 'none',
                        cursor: 'pointer'
                      }}
                    >
                      Back
                    </motion.button>
                    <motion.button
                      onClick={handleCreateAndSave}
                      disabled={!newCollectionName.trim() || isCreating}
                      whileHover={{ scale: (newCollectionName.trim() && !isCreating) ? 1.02 : 1 }}
                      whileTap={{ scale: (newCollectionName.trim() && !isCreating) ? 0.98 : 1 }}
                      style={{
                        flex: 2,
                        padding: '12px',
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
                        justifyContent: 'center',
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
                        'Create & Save'
                      )}
                    </motion.button>
                  </div>
                </div>
              )}
            </>
          )}
        </div>

        {/* Footer */}
        {!showCreateNew && (
          <div style={{ padding: '16px 32px', borderTop: '1px solid #F5E6E3' }}>
            <motion.button
              onClick={onClose}
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              style={{
                width: '100%',
                padding: '12px',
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
          </div>
        )}
      </motion.div>
    </>
  )
}

export default SaveToCollectionModal
