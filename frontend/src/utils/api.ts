import axios, { AxiosError, InternalAxiosRequestConfig } from 'axios'

export const ACCESS_TOKEN_KEY = 'sp_access_token'
export const REFRESH_TOKEN_KEY = 'sp_refresh_token'

function resolveApiBaseURL(): string {
  if (import.meta.env?.VITE_API_BASE_URL) return import.meta.env.VITE_API_BASE_URL
  return '/api'
}

export const api = axios.create({
  baseURL: resolveApiBaseURL(),
  withCredentials: true
})

const publicAuthPaths = [
  '/auth/login',
  '/auth/register',
  '/auth/send-otp',
  '/auth/verify-otp',
  '/auth/forgot-password',
  '/auth/reset-password',
  '/auth/refresh'
]

function isPublicAuthPath(url?: string): boolean {
  if (!url) return false
  const clean = url.startsWith('/') ? url : `/${url}`
  return publicAuthPaths.some((p) => clean.includes(p))
}

api.interceptors.request.use((config: InternalAxiosRequestConfig) => {
  if (typeof window !== 'undefined') {
    if (isPublicAuthPath(config.url)) {
      if (config.headers && config.headers.Authorization) {
        delete config.headers.Authorization
      }
    } else {
      const token = localStorage.getItem(ACCESS_TOKEN_KEY)
      if (token) {
        config.headers.Authorization = `Bearer ${token}`
      }
    }
  }
  return config
})

let isRefreshing = false
let failedQueue: { resolve: (value?: unknown) => void; reject: (reason?: unknown) => void }[] = []

const processQueue = (error: unknown) => {
  failedQueue.forEach(({ reject }) => reject(error))
  failedQueue = []
}

api.interceptors.response.use(
  (response) => response,
  async (error: AxiosError) => {
    const originalRequest = error.config as InternalAxiosRequestConfig & { _retry?: boolean }

    if (error.response?.status !== 401 || !originalRequest || originalRequest._retry) {
      return Promise.reject(error)
    }

    if (isPublicAuthPath(originalRequest.url)) {
      return Promise.reject(error)
    }

    if (originalRequest.url?.includes('/auth/refresh')) {
      return Promise.reject(error)
    }

    if (isRefreshing) {
      return new Promise((resolve, reject) => {
        failedQueue.push({ resolve, reject })
      })
        .then(() => api(originalRequest))
        .catch((err) => Promise.reject(err))
    }

    originalRequest._retry = true
    isRefreshing = true

    try {
      const refreshToken =
        typeof window !== 'undefined' ? localStorage.getItem(REFRESH_TOKEN_KEY) : null
      if (!refreshToken) {
        throw new Error('No refresh token')
      }

      const base = api.defaults.baseURL?.replace(/\/$/, '') || ''
      const { data } = await axios.post<{ data?: { token?: string; refreshToken?: string } }>(
        `${base}/auth/refresh`,
        { refreshToken },
        { withCredentials: true }
      )

      const nextAccess = data?.data?.token
      const nextRefresh = data?.data?.refreshToken
      if (typeof window !== 'undefined') {
        if (nextAccess) localStorage.setItem(ACCESS_TOKEN_KEY, nextAccess)
        if (nextRefresh) localStorage.setItem(REFRESH_TOKEN_KEY, nextRefresh)
      }

      failedQueue.forEach(({ resolve }) => resolve(true))
      failedQueue = []
      return api(originalRequest)
    } catch (refreshError) {
      processQueue(refreshError)
      if (typeof window !== 'undefined') {
        localStorage.removeItem(ACCESS_TOKEN_KEY)
        localStorage.removeItem(REFRESH_TOKEN_KEY)
      }
      return Promise.reject(refreshError)
    } finally {
      isRefreshing = false
    }
  }
)
