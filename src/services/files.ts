import { API_BASE_URL } from '../config/config'

export interface TextFile {
  id: number
  filename: string
  content: string
  created_at: string
  updated_at: string
}

interface FileResponse {
  success: boolean
  message: string
  file?: TextFile
  files?: TextFile[]
  errors?: string[]
}

export const filesAPI = {
  // Create a new file
  async createFile(filename: string, content: string = ''): Promise<FileResponse> {
    const response = await fetch(`${API_BASE_URL}/api/files`, {
      method: 'POST',
      credentials: 'include', // IMPORTANT
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ filename, content })
    })
    return response.json()
  },

  // Get all files for current user
  async getAllFiles(): Promise<FileResponse> {
    const response = await fetch(`${API_BASE_URL}/api/files`, {
      credentials: 'include' // IMPORTANT
    })
    return response.json()
  },

  // Get a specific file
  async getFile(fileId: number): Promise<FileResponse> {
    const response = await fetch(`${API_BASE_URL}/api/files/${fileId}`, {
      credentials: 'include' // IMPORTANT
    })
    return response.json()
  },

  // Update file content
  async updateFile(fileId: number, content: string): Promise<FileResponse> {
    const response = await fetch(`${API_BASE_URL}/api/files/${fileId}`, {
      method: 'PUT',
      credentials: 'include', // IMPORTANT
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ content })
    })
    return response.json()
  },

  // Rename a file
  async renameFile(fileId: number, newFilename: string): Promise<FileResponse> {
    const response = await fetch(`${API_BASE_URL}/api/files/${fileId}/rename`, {
      method: 'PATCH',
      credentials: 'include', // IMPORTANT
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ newFilename })
    })
    return response.json()
  },

  // Delete a file
  async deleteFile(fileId: number): Promise<FileResponse> {
    const response = await fetch(`${API_BASE_URL}/api/files/${fileId}`, {
      method: 'DELETE',
      credentials: 'include' // IMPORTANT
    })
    return response.json()
  }
}
