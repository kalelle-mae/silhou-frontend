import { API_BASE_URL } from '../config/config'
import type { LockerMeta } from '../components/locker/lockerMeta'

export interface PasswordEntry {
  id: number
  name: string
  email: string | null
  username: string | null
  password: string
  notes: string | null
  metadata: LockerMeta | null
  created_at: string
  updated_at: string
}

export interface PasswordGenerateOptions {
  length?: number
  includeUppercase?: boolean
  includeLowercase?: boolean
  includeNumbers?: boolean
  includeSymbols?: boolean
}

export const passwordsAPI = {
  // Create a new password entry
  async createEntry(data: {
    name: string
    email?: string
    username?: string
    password: string
    notes?: string
    metadata?: LockerMeta
  }) {
    try {
      const response = await fetch(`${API_BASE_URL}/api/passwords`, {
        method: 'POST',
        credentials: 'include',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data),
      })
      const result = await response.json()
      
      // Log error details for debugging
      if (!result.success) {
        console.error('Password creation failed:', result)
      }
      
      return result
    } catch (error) {
      console.error('Network error creating password:', error)
      return { success: false, message: 'Network error occurred' }
    }
  },

  // Get all password entries (with optional search)
  async getAllEntries(search?: string) {
    const url = search
      ? `${API_BASE_URL}/api/passwords?search=${encodeURIComponent(search)}`
      : `${API_BASE_URL}/api/passwords`
    const response = await fetch(url, {
      credentials: 'include',
    })
    return response.json()
  },

  // Get a specific entry
  async getEntry(entryId: number) {
    const response = await fetch(`${API_BASE_URL}/api/passwords/${entryId}`, {
      credentials: 'include',
    })
    return response.json()
  },

  // Update entry
  async updateEntry(
    entryId: number,
    data: {
      name?: string
      email?: string
      username?: string
      password?: string
      notes?: string
      metadata?: LockerMeta
    }
  ) {
    const response = await fetch(`${API_BASE_URL}/api/passwords/${entryId}`, {
      method: 'PUT',
      credentials: 'include',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(data),
    })
    return response.json()
  },

  // Delete entry
  async deleteEntry(entryId: number) {
    const response = await fetch(`${API_BASE_URL}/api/passwords/${entryId}`, {
      method: 'DELETE',
      credentials: 'include',
    })
    return response.json()
  },

  // Generate a secure password
  async generatePassword(options?: PasswordGenerateOptions) {
    const response = await fetch(`${API_BASE_URL}/api/passwords/generate`, {
      method: 'POST',
      credentials: 'include',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(options || {}),
    })
    return response.json()
  },

  // Check password strength
  async checkStrength(password: string) {
    const response = await fetch(`${API_BASE_URL}/api/passwords/check-strength`, {
      method: 'POST',
      credentials: 'include',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ password }),
    })
    return response.json()
  },
}
