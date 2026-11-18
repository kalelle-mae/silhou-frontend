import { createContext, useContext, useState, useEffect, ReactNode } from 'react'
import { authAPI, User } from '../services/auth'

interface AuthContextType {
  user: User | null
  loading: boolean
  login: (username: string, password: string) => Promise<{ success: boolean; message: string }>
  register: (username: string, password: string) => Promise<{ success: boolean; message: string }>
  logout: () => Promise<void>
}

const AuthContext = createContext<AuthContextType | undefined>(undefined)

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(null)
  const [loading, setLoading] = useState(true)

  // Check authentication on mount
  useEffect(() => {
    checkAuth()
  }, [])

  const checkAuth = async () => {
    try {
      const data = await authAPI.getCurrentUser()
      if (data.success && data.user) {
        setUser(data.user)
      }
    } catch (error) {
      console.error('Auth check failed:', error)
    } finally {
      setLoading(false)
    }
  }

  const register = async (username: string, password: string) => {
    try {
      const data = await authAPI.register(username, password)
      if (data.success) {
        return { success: true, message: data.message }
      }
      return { success: false, message: data.message }
    } catch (error) {
      return { success: false, message: 'Registration failed' }
    }
  }

  const login = async (username: string, password: string) => {
    try {
      const data = await authAPI.login(username, password)
      if (data.success && data.user) {
        setUser(data.user)
        return { success: true, message: data.message }
      }
      return { success: false, message: data.message }
    } catch (error) {
      return { success: false, message: 'Login failed' }
    }
  }

  const logout = async () => {
    try {
      await authAPI.logout()
      setUser(null)
    } catch (error) {
      console.error('Logout failed:', error)
    }
  }

  return (
    <AuthContext.Provider value={{ user, loading, login, register, logout }}>
      {children}
    </AuthContext.Provider>
  )
}

export function useAuth() {
  const context = useContext(AuthContext)
  if (context === undefined) {
    throw new Error('useAuth must be used within AuthProvider')
  }
  return context
}
