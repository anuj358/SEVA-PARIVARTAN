import React, { createContext, useContext, useEffect, useMemo, useState } from 'react'
import { ACCESS_TOKEN_KEY, REFRESH_TOKEN_KEY, api } from '../utils/api'

export type UserProfile = {
  id?: string
  userId?: string
  fullName?: string
  designation?: string
  cadre?: string
  employeeId?: string
  currentPosting?: {
    state: string
    district: string
    block: string
    schoolName?: string
    schoolAddress?: string
  }
  desiredPosting?: {
    state: string
    targetDistrict: string
    preferredBlock?: string
  }
  mobile?: string
  email?: string
  kycStatus?: string
}

export type AuthUser = {
  id: string
  name: string
  email: string
  mobile?: string
  role: 'USER' | 'ADMIN'
  isVerified?: boolean
  kycStatus?: string
  profile?: UserProfile | null
}

type AuthContextType = {
  user: AuthUser | null
  loading: boolean
  login: (identifier: string, password: string) => Promise<AuthUser>
  logout: () => Promise<void>
  refreshUser: () => Promise<void>
}

const AuthContext = createContext<AuthContextType | undefined>(undefined)

export const AuthProvider: React.FC<React.PropsWithChildren> = ({ children }) => {
  const [user, setUser] = useState<AuthUser | null>(null)
  const [loading, setLoading] = useState(true)

  const parseAuthResponse = (payload: any): AuthUser => {
    const roles: string[] = payload?.roles || []
    const isAdmin = roles.some((r: any) => String(r).includes('ADMIN')) || payload?.role === 'ADMIN'
    
    return {
      id: payload?.userId || payload?.id || '',
      name: payload?.fullName || payload?.name || payload?.email || 'Teacher',
      email: payload?.email || '',
      mobile: payload?.mobile || '',
      role: isAdmin ? 'ADMIN' : 'USER',
      isVerified: payload?.isVerified ?? true,
      kycStatus: payload?.kycStatus || 'PENDING',
      profile: payload?.profile || null
    }
  }

  const refreshUser = async () => {
    const token = typeof window !== 'undefined' ? localStorage.getItem(ACCESS_TOKEN_KEY) : null
    if (!token) {
      setUser(null)
      return
    }
    try {
      const { data } = await api.get('/auth/me')
      const payload = data?.data || data
      if (payload) {
        setUser(parseAuthResponse(payload))
      }
    } catch (err) {
      // If token invalid, clear
      if (typeof window !== 'undefined') {
        localStorage.removeItem(ACCESS_TOKEN_KEY)
        localStorage.removeItem(REFRESH_TOKEN_KEY)
      }
      setUser(null)
    }
  }

  useEffect(() => {
    if (typeof window === 'undefined') {
      setLoading(false)
      return
    }

    const token = localStorage.getItem(ACCESS_TOKEN_KEY)
    if (!token) {
      setLoading(false)
      return
    }

    refreshUser().finally(() => setLoading(false))
  }, [])

  const login = async (identifier: string, password: string): Promise<AuthUser> => {
    const { data } = await api.post('/auth/login', { identifier, password })
    const payload = data?.data || data
    const token = payload?.token
    const refreshToken = payload?.refreshToken

    if (typeof window !== 'undefined') {
      if (token) localStorage.setItem(ACCESS_TOKEN_KEY, token)
      if (refreshToken) localStorage.setItem(REFRESH_TOKEN_KEY, refreshToken)
    }

    const authUser = parseAuthResponse(payload)
    setUser(authUser)
    return authUser
  }

  const logout = async () => {
    if (typeof window !== 'undefined') {
      localStorage.removeItem(ACCESS_TOKEN_KEY)
      localStorage.removeItem(REFRESH_TOKEN_KEY)
    }
    setUser(null)
    window.location.assign('/')
  }

  const value = useMemo(() => ({ user, loading, login, logout, refreshUser }), [user, loading])
  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>
}

export const useAuth = (): AuthContextType => {
  const ctx = useContext(AuthContext)
  if (!ctx) throw new Error('useAuth must be used within AuthProvider')
  return ctx
}
