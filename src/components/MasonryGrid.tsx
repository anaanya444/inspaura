import React, { useEffect, useRef, useState } from 'react'
import { motion } from 'framer-motion'
import { InspoImage } from '../types'
import ImageCard from './ImageCard'

interface MasonryGridProps {
  images: InspoImage[]
  columns?: number
  gap?: number
  onImageClick?: (image: InspoImage) => void
  onSaveToggle?: (imageId: string) => void
}

const MasonryGrid: React.FC<MasonryGridProps> = ({
  images,
  columns = 4,
  gap = 16,
  onImageClick,
  onSaveToggle
}) => {
  const containerRef = useRef<HTMLDivElement>(null)
  const [columnCount, setColumnCount] = useState(columns)

  useEffect(() => {
    const handleResize = () => {
      const width = containerRef.current?.offsetWidth || 0
      if (width < 480) setColumnCount(2)
      else if (width < 768) setColumnCount(3)
      else if (width < 1024) setColumnCount(4)
      else if (width < 1536) setColumnCount(5)
      else setColumnCount(6)
    }

    handleResize()
    window.addEventListener('resize', handleResize)
    return () => window.removeEventListener('resize', handleResize)
  }, [])

  const getColumns = () => {
    const cols: InspoImage[][] = Array.from({ length: columnCount }, () => [])
    images.forEach((image, index) => {
      cols[index % columnCount].push(image)
    })
    return cols
  }

  const columns_array = getColumns()

  return (
    <div
      ref={containerRef}
      style={{
        display: 'flex',
        gap: `${gap}px`,
        width: '100%',
        padding: '0 16px'
      }}
    >
      {columns_array.map((column, columnIndex) => (
        <div
          key={columnIndex}
          style={{
            display: 'flex',
            flexDirection: 'column',
            gap: `${gap}px`,
            flex: 1
          }}
        >
          {column.map((image, imageIndex) => (
            <motion.div
              key={image.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{
                duration: 0.4,
                delay: imageIndex * 0.05,
                ease: 'easeOut'
              }}
            >
              <ImageCard
                image={image}
                onClick={() => onImageClick?.(image)}
                onSaveToggle={() => onSaveToggle?.(image.id)}
              />
            </motion.div>
          ))}
        </div>
      ))}
    </div>
  )
}

export default MasonryGrid
