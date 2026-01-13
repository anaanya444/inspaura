import axios from 'axios'
import { InspoImage, SearchFilters, Collection, Page } from '../types'

const API_BASE_URL = import.meta.env.VITE_API_URL || 'http://localhost:8080/api'

const api = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json'
  }
})

// Add auth token to requests
api.interceptors.request.use((config) => {
  const token = localStorage.getItem('token')
  console.log('🔑 Request interceptor - Token:', token ? 'EXISTS' : 'MISSING')
  console.log('📍 Request URL:', config.url)
  console.log('🔧 Request method:', config.method)
  if (token) {
    config.headers.Authorization = `Bearer ${token}`
    console.log('✅ Authorization header set')
  } else {
    console.log('❌ No token found in localStorage')
  }
  return config
})

// Add response interceptor for debugging
api.interceptors.response.use(
  (response) => {
    console.log('✅ Response success:', response.config.url, response.status)
    return response
  },
  (error) => {
    console.log('❌ Response error:', error.config?.url)
    console.log('❌ Error status:', error.response?.status)
    console.log('❌ Error data:', error.response?.data)
    console.log('❌ Error headers:', error.response?.headers)
    return Promise.reject(error)
  }
)

export const authAPI = {
  login: async (email: string, password: string) => {
    const response = await api.post('/auth/login', { email, password })
    return response.data
  },

  register: async (email: string, password: string, name: string) => {
    const response = await api.post('/auth/register', { email, password, name })
    return response.data
  }
}

export const imageAPI = {
  getImages: async (page: number = 0, size: number = 20): Promise<Page<InspoImage>> => {
    const response = await api.get('/images', {
      params: { page, size }
    })
    return response.data
  },

  searchImages: async (filters: SearchFilters, page: number = 0, size: number = 20): Promise<Page<InspoImage>> => {
    const response = await api.post('/images/search', filters, {
      params: { page, size }
    })
    return response.data
  },

  getImageById: async (id: string): Promise<InspoImage> => {
    const response = await api.get(`/images/${id}`)
    return response.data
  },

  saveImage: async (imageId: string): Promise<void> => {
    await api.post(`/images/${imageId}/save`)
  },

  unsaveImage: async (imageId: string): Promise<void> => {
    await api.delete(`/images/${imageId}/save`)
  },

  getSavedImages: async (page: number = 0, size: number = 20): Promise<InspoImage[]> => {
    const response = await api.get('/images/saved', {
      params: { page, size }
    })
    return response.data.content || response.data
  },

  getTags: async (): Promise<string[]> => {
    const response = await api.get('/images/tags')
    return response.data
  }
}

export const collectionAPI = {
  getCollections: async (): Promise<Collection[]> => {
    const response = await api.get('/collections')
    return response.data
  },

  getCollectionById: async (id: string): Promise<Collection> => {
    const response = await api.get(`/collections/${id}`)
    return response.data
  },

  createCollection: async (name: string, description?: string): Promise<Collection> => {
    const response = await api.post('/collections', { name, description })
    return response.data
  },

  addImageToCollection: async (collectionId: string, imageId: string): Promise<void> => {
    await api.post(`/collections/${collectionId}/images/${imageId}`)
  },

  removeImageFromCollection: async (collectionId: string, imageId: string): Promise<void> => {
    await api.delete(`/collections/${collectionId}/images/${imageId}`)
  }
}

export default api
