export interface InspoImage {
  id: string
  url: string
  thumbnailUrl?: string
  title: string
  description?: string
  tags: string[]
  width: number
  height: number
  dominantColor?: string
  relevanceScore?: number
  createdAt: string
  savedCount: number
  isSaved: boolean
}

export interface Collection {
  id: string
  name: string
  description?: string
  imageCount: number
  coverImages: string[]
  createdAt: string
  updatedAt: string
}

export interface SearchFilters {
  query: string
  tags?: string[]
  orientation?: 'portrait' | 'landscape' | 'square'
  color?: string
}

export interface User {
  id: string
  name: string
  email: string
  avatar?: string
}

export interface Page<T> {
  content: T[]
  totalPages: number
  totalElements: number
  size: number
  number: number
  first: boolean
  last: boolean
  empty: boolean
}
