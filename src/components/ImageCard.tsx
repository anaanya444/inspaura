import React, { useState } from 'react'
import { motion } from 'framer-motion'
import { InspoImage } from '../types'

interface ImageCardProps {
  image: InspoImage
  onClick?: () => void
  onSaveToggle?: () => void
}

const ImageCard: React.FC<ImageCardProps> = ({ image, onClick, onSaveToggle }) => {
  const [isHovered, setIsHovered] = useState(false)
  const [imageLoaded, setImageLoaded] = useState(false)

  return (
    <motion.div
      style={{
        position: 'relative',
        borderRadius: '16px',
        overflow: 'hidden',
        backgroundColor: '#F5E6E3',
        cursor: 'pointer',
        boxShadow: isHovered
          ? '0 8px 24px rgba(45, 36, 36, 0.12)'
          : '0 1px 3px rgba(45, 36, 36, 0.08)',
        transition: 'box-shadow 250ms ease-in-out'
      }}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      onClick={onClick}
      whileHover={{ y: -4 }}
    >
      <img
        src={image.thumbnailUrl || image.url}
        alt={image.title}
        loading="lazy"
        onLoad={() => setImageLoaded(true)}
        style={{
          width: '100%',
          display: 'block',
          opacity: imageLoaded ? 1 : 0,
          transition: 'opacity 250ms ease-in-out'
        }}
      />

      {!imageLoaded && (
        <div
          style={{
            width: '100%',
            height: '200px',
            backgroundColor: '#E8DDD9',
            animation: 'pulse 1.5s ease-in-out infinite'
          }}
        />
      )}

      {isHovered && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          style={{
            position: 'absolute',
            top: 0,
            left: 0,
            right: 0,
            bottom: 0,
            background: 'linear-gradient(180deg, rgba(45, 36, 36, 0.4) 0%, rgba(45, 36, 36, 0.1) 50%, rgba(45, 36, 36, 0.6) 100%)',
            padding: '16px',
            display: 'flex',
            flexDirection: 'column',
            justifyContent: 'space-between'
          }}
        >
          <div style={{ display: 'flex', justifyContent: 'flex-end' }}>
            <motion.button
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.9 }}
              onClick={(e) => {
                e.stopPropagation()
                onSaveToggle?.()
              }}
              style={{
                width: '40px',
                height: '40px',
                borderRadius: '50%',
                backgroundColor: '#FFFFFF',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                boxShadow: '0 2px 8px rgba(0, 0, 0, 0.15)'
              }}
            >
              <svg
                width="20"
                height="20"
                viewBox="0 0 24 24"
                fill={image.isSaved ? '#E8C4BC' : 'none'}
                stroke={image.isSaved ? '#E8C4BC' : '#2D2424'}
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <path d="M19 21l-7-5-7 5V5a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2z" />
              </svg>
            </motion.button>
          </div>

          <div style={{ color: '#FFFFFF' }}>
            <h3 style={{
              fontSize: '16px',
              fontWeight: 600,
              marginBottom: '4px',
              color: '#FFFFFF'
            }}>
              {image.title}
            </h3>
            {image.tags.length > 0 && (
              <div style={{
                display: 'flex',
                gap: '6px',
                flexWrap: 'wrap',
                marginTop: '8px'
              }}>
                {image.tags.slice(0, 3).map((tag) => (
                  <span
                    key={tag}
                    style={{
                      fontSize: '12px',
                      padding: '4px 10px',
                      backgroundColor: 'rgba(255, 255, 255, 0.2)',
                      backdropFilter: 'blur(10px)',
                      borderRadius: '12px',
                      color: '#FFFFFF'
                    }}
                  >
                    {tag}
                  </span>
                ))}
              </div>
            )}
          </div>
        </motion.div>
      )}
    </motion.div>
  )
}

export default ImageCard
