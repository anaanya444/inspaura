import React, { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { imageAPI } from '../services/api'

interface SearchBarProps {
  onSearch: (query: string, tags: string[]) => void
  placeholder?: string
}

const SearchBar: React.FC<SearchBarProps> = ({
  onSearch,
  placeholder = 'Search for inspiration...'
}) => {
  const [query, setQuery] = useState('')
  const [isFocused, setIsFocused] = useState(false)
  const [selectedTags, setSelectedTags] = useState<string[]>([])
  const [availableTags, setAvailableTags] = useState<string[]>([])
  const [isLoadingTags, setIsLoadingTags] = useState(false)

  useEffect(() => {
    fetchTags()
  }, [])

  const fetchTags = async () => {
    setIsLoadingTags(true)
    try {
      const tags = await imageAPI.getTags()
      setAvailableTags(tags)
    } catch (error) {
      console.error('Error fetching tags:', error)
    } finally {
      setIsLoadingTags(false)
    }
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    onSearch(query, selectedTags)
  }

  const handleTagClick = (tag: string) => {
    if (selectedTags.includes(tag)) {
      setSelectedTags(selectedTags.filter(t => t !== tag))
    } else {
      setSelectedTags([...selectedTags, tag])
    }
  }

  const clearAllFilters = () => {
    setQuery('')
    setSelectedTags([])
    onSearch('', [])
  }

  useEffect(() => {
    // Auto-search when tags change
    onSearch(query, selectedTags)
  }, [selectedTags])

  const displayedTags = availableTags.slice(0, 12)

  return (
    <div style={{ maxWidth: '800px', width: '100%', margin: '0 auto' }}>
      <motion.form
        onSubmit={handleSubmit}
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4 }}
      >
        <div
          style={{
            position: 'relative',
            display: 'flex',
            alignItems: 'center',
            backgroundColor: '#FFFFFF',
            borderRadius: '24px',
            padding: '12px 20px',
            boxShadow: isFocused
              ? '0 8px 24px rgba(45, 36, 36, 0.12)'
              : '0 2px 8px rgba(45, 36, 36, 0.08)',
            transition: 'box-shadow 250ms ease-in-out',
            border: `2px solid ${isFocused ? '#E8C4BC' : 'transparent'}`
          }}
        >
          <svg
            width="20"
            height="20"
            viewBox="0 0 24 24"
            fill="none"
            stroke="#A89088"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
            style={{ marginRight: '12px', flexShrink: 0 }}
          >
            <circle cx="11" cy="11" r="8" />
            <path d="m21 21-4.35-4.35" />
          </svg>

          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            onFocus={() => setIsFocused(true)}
            onBlur={() => setIsFocused(false)}
            placeholder={placeholder}
            style={{
              flex: 1,
              border: 'none',
              background: 'none',
              fontSize: '16px',
              color: '#2D2424',
              fontFamily: "'Inter', sans-serif",
              outline: 'none'
            }}
          />

          {(query || selectedTags.length > 0) && (
            <motion.button
              type="button"
              onClick={clearAllFilters}
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.9 }}
              style={{
                width: '24px',
                height: '24px',
                borderRadius: '50%',
                backgroundColor: '#E8DDD9',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                marginLeft: '8px',
                border: 'none',
                cursor: 'pointer',
                flexShrink: 0
              }}
            >
              <svg
                width="14"
                height="14"
                viewBox="0 0 24 24"
                fill="none"
                stroke="#5A4842"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <line x1="18" y1="6" x2="6" y2="18" />
                <line x1="6" y1="6" x2="18" y2="18" />
              </svg>
            </motion.button>
          )}
        </div>
      </motion.form>

      {/* Selected Tags */}
      <AnimatePresence>
        {selectedTags.length > 0 && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            style={{
              marginTop: '16px',
              display: 'flex',
              flexWrap: 'wrap',
              gap: '8px',
              alignItems: 'center'
            }}
          >
            <span
              style={{
                fontSize: '13px',
                color: '#A89088',
                fontWeight: 500
              }}
            >
              Selected:
            </span>
            {selectedTags.map((tag) => (
              <motion.button
                key={tag}
                onClick={() => handleTagClick(tag)}
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.8 }}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                style={{
                  padding: '6px 12px',
                  borderRadius: '16px',
                  backgroundColor: '#E8C4BC',
                  color: '#5A4842',
                  fontSize: '13px',
                  fontWeight: 500,
                  border: 'none',
                  cursor: 'pointer',
                  display: 'flex',
                  alignItems: 'center',
                  gap: '6px'
                }}
              >
                {tag}
                <svg
                  width="12"
                  height="12"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <line x1="18" y1="6" x2="6" y2="18" />
                  <line x1="6" y1="6" x2="18" y2="18" />
                </svg>
              </motion.button>
            ))}
          </motion.div>
        )}
      </AnimatePresence>

      {/* Available Tags */}
      {!isLoadingTags && availableTags.length > 0 && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.2 }}
          style={{
            marginTop: selectedTags.length > 0 ? '12px' : '16px',
            display: 'flex',
            flexWrap: 'wrap',
            gap: '8px',
            alignItems: 'center'
          }}
        >
          <span
            style={{
              fontSize: '13px',
              color: '#A89088',
              fontWeight: 500
            }}
          >
            Popular tags:
          </span>
          {displayedTags
            .filter(tag => !selectedTags.includes(tag))
            .map((tag) => (
              <motion.button
                key={tag}
                onClick={() => handleTagClick(tag)}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                style={{
                  padding: '6px 12px',
                  borderRadius: '16px',
                  backgroundColor: '#F5E6E3',
                  color: '#5A4842',
                  fontSize: '13px',
                  fontWeight: 400,
                  border: '1px solid transparent',
                  cursor: 'pointer',
                  transition: 'all 200ms ease'
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.backgroundColor = '#E8DDD9'
                  e.currentTarget.style.borderColor = '#E8C4BC'
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.backgroundColor = '#F5E6E3'
                  e.currentTarget.style.borderColor = 'transparent'
                }}
              >
                {tag}
              </motion.button>
            ))}
        </motion.div>
      )}
    </div>
  )
}

export default SearchBar
