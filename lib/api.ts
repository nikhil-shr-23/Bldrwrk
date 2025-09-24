import axios from 'axios'

const API_BASE_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:3000/api'

export const api = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
})

// Add auth token to requests
api.interceptors.request.use((config) => {
  if (typeof window !== 'undefined') {
    const token = document.cookie
      .split('; ')
      .find(row => row.startsWith('auth-token='))
      ?.split('=')[1]
    
    if (token) {
      config.headers.Authorization = `Bearer ${token}`
    }
  }
  return config
})

export interface ApiError {
  message: string
  status?: number
}

export function handleApiError(error: any): ApiError {
  if (error.response?.data?.message) {
    return {
      message: error.response.data.message,
      status: error.response.status,
    }
  }
  
  if (error.message) {
    return { message: error.message }
  }
  
  return { message: 'An unexpected error occurred' }
}
