import { useState, useEffect } from 'react'
import { passwordsAPI, PasswordEntry, PasswordGenerateOptions } from '../../services/passwords'
import { PasswordCard } from './vault/PasswordCard'
import { PasswordForm } from './vault/PasswordForm'
import { PasswordGenerator } from './vault/PasswordGenerator'

interface PasswordVaultProps {
  isOpen: boolean
  isMaximized: boolean
  onClose: () => void
  onMinimize: () => void
  onMaximize: () => void
}

export const PasswordVault = ({ isOpen, isMaximized, onClose, onMinimize, onMaximize }: PasswordVaultProps) => {
  const [entries, setEntries] = useState<PasswordEntry[]>([])
  const [search, setSearch] = useState('')
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')
  const [activeView, setActiveView] = useState<'list' | 'add' | 'edit' | 'generate'>('list')
  const [editingEntry, setEditingEntry] = useState<PasswordEntry | null>(null)
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    username: '',
    password: '',
    notes: '',
  })
  const [passwordStrength, setPasswordStrength] = useState(0)
  const [generatedPassword, setGeneratedPassword] = useState('')
  const [generatorOptions, setGeneratorOptions] = useState<PasswordGenerateOptions>({
    length: 16,
    includeUppercase: true,
    includeLowercase: true,
    includeNumbers: true,
    includeSymbols: true,
  })

  useEffect(() => {
    if (isOpen) loadEntries()
  }, [isOpen])

  const loadEntries = async (searchQuery?: string) => {
    setLoading(true)
    setError('')
    try {
      const data = await passwordsAPI.getAllEntries(searchQuery)
      if (data.success) {
        setEntries(data.entries)
      } else {
        setError('Failed to load passwords')
      }
    } catch (err) {
      setError('Error loading passwords')
      console.error('Error loading passwords:', err)
    } finally {
      setLoading(false)
    }
  }

  const handleSearch = (value: string) => {
    setSearch(value)
    loadEntries(value || undefined)
  }

  const copyToClipboard = async (text: string, field: string) => {
    try {
      await navigator.clipboard.writeText(text)
      console.log(`${field} copied!`)
    } catch (err) {
      console.error('Failed to copy:', err)
    }
  }

  const handleDelete = async (id: number, name: string) => {
    if (!confirm(`Delete "${name}"? This cannot be undone.`)) return
    setError('')
    try {
      const data = await passwordsAPI.deleteEntry(id)
      if (data.success) {
        setEntries(entries.filter((e) => e.id !== id))
      } else {
        setError(data.message || 'Failed to delete entry')
      }
    } catch (err) {
      setError('Error deleting entry')
      console.error('Error deleting entry:', err)
    }
  }

  const checkPasswordStrength = async (password: string) => {
    if (!password) {
      setPasswordStrength(0)
      return
    }
    try {
      const data = await passwordsAPI.checkStrength(password)
      if (data.success) setPasswordStrength(data.strength)
    } catch (err) {
      console.error('Error checking strength:', err)
    }
  }

  const handlePasswordChange = (password: string) => {
    setFormData({ ...formData, password })
    checkPasswordStrength(password)
  }

  const handleFormChange = (field: string, value: string) => {
    setFormData({ ...formData, [field]: value })
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setError('')
    if (!formData.name || !formData.password) {
      setError('Name and password are required')
      return
    }
    try {
      if (editingEntry) {
        const data = await passwordsAPI.updateEntry(editingEntry.id, formData)
        if (data.success) {
          setEntries(entries.map((e) => (e.id === editingEntry.id ? data.entry : e)))
          resetForm()
          setActiveView('list')
        } else {
          // Show detailed error message
          const errorMsg = data.message || 'Failed to update entry'
          const detailedError = data.error ? `${errorMsg}: ${data.error}` : errorMsg
          setError(detailedError)
        }
      } else {
        const data = await passwordsAPI.createEntry(formData)
        console.log('Backend response:', data) // Debug log
        if (data.success) {
          setEntries([data.entry, ...entries])
          resetForm()
          setActiveView('list')
        } else {
          // Show detailed error message with all available info
          let errorMsg = data.message || 'Failed to create entry'
          
          // If there's validation error details, show them
          if (data.errors && typeof data.errors === 'object') {
            const errorDetails = Object.entries(data.errors)
              .map(([field, msg]) => `${field}: ${msg}`)
              .join(', ')
            errorMsg = `${errorMsg} - ${errorDetails}`
          } else if (data.error) {
            errorMsg = `${errorMsg}: ${data.error}`
          }
          
          setError(errorMsg)
          console.error('Create password error:', data)
        }
      }
    } catch (err: any) {
      const errorMsg = err?.message || 'Error saving entry'
      setError(errorMsg)
      console.error('Error saving entry:', err)
    }
  }

  const resetForm = () => {
    setFormData({
      name: '',
      email: '',
      username: '',
      password: '',
      notes: '',
    })
    setPasswordStrength(0)
    setEditingEntry(null)
  }

  const startEdit = (entry: PasswordEntry) => {
    setEditingEntry(entry)
    setFormData({
      name: entry.name,
      email: entry.email || '',
      username: entry.username || '',
      password: entry.password,
      notes: entry.notes || '',
    })
    checkPasswordStrength(entry.password)
    setActiveView('edit')
  }

  const generatePassword = async () => {
    setError('')
    try {
      const data = await passwordsAPI.generatePassword(generatorOptions)
      if (data.success) {
        setGeneratedPassword(data.password)
        setPasswordStrength(data.strength)
      } else {
        setError('Failed to generate password')
      }
    } catch (err) {
      setError('Error generating password')
      console.error('Error generating password:', err)
    }
  }

  const useGeneratedPassword = () => {
    setFormData({ ...formData, password: generatedPassword })
    setActiveView(editingEntry ? 'edit' : 'add')
  }

  if (!isOpen) return null

  return (
    <>
      {/* Backdrop */}
      <div className="fixed inset-0 z-30 bg-black/30 backdrop-blur-sm" onClick={onClose} />

      {/* Main Vault Window */}
      <div className={`absolute z-40 flex flex-col transition-all ${
        isMaximized 
          ? 'bottom-16 left-4 right-4 top-4 h-auto w-auto' 
          : 'left-1/2 top-1/2 h-[600px] w-full max-w-5xl -translate-x-1/2 -translate-y-1/2 transform'
      }`}>
        <div className="flex h-full w-full overflow-hidden rounded-xl border border-[#F692C8]/30 bg-gradient-to-b from-[#3D2537]/95 to-[#261326]/95 shadow-2xl backdrop-blur-xl">
          {/* Sidebar */}
          <div className="flex w-64 flex-col border-r border-[#F692C8]/20 bg-[#320F30]/50">
            {/* Header */}
            <div className="flex items-center justify-between border-b border-[#F692C8]/20 p-4">
              <div className="flex items-center gap-3">
                {/* macOS Buttons */}
                <div className="flex gap-2">
                  <button
                    onClick={onClose}
                    className="group/btn relative h-3 w-3 rounded-full bg-[#FF5F57] transition-all hover:bg-[#FF5F57]/80"
                    title="Close"
                  >
                    <span className="absolute inset-0 flex items-center justify-center text-[8px] font-bold leading-none text-[#8B0000] opacity-0 group-hover/btn:opacity-100">
                      ×
                    </span>
                  </button>
                  <button
                    onClick={onMinimize}
                    className="group/btn relative h-3 w-3 rounded-full bg-[#FFBD2E] transition-all hover:bg-[#FFBD2E]/80"
                    title="Minimize"
                  >
                    <span className="absolute inset-0 flex items-center justify-center text-[8px] font-bold leading-none text-[#995700] opacity-0 group-hover/btn:opacity-100">
                      −
                    </span>
                  </button>
                  <button
                    onClick={onMaximize}
                    className="group/btn relative h-3 w-3 rounded-full bg-[#28C940] transition-all hover:bg-[#28C940]/80"
                    title="Maximize"
                  >
                    <span className="absolute inset-0 flex items-center justify-center text-[8px] font-bold leading-none text-[#006400] opacity-0 group-hover/btn:opacity-100">
                      {isMaximized ? '−' : '+'}
                    </span>
                  </button>
                </div>
                <h3 className="text-sm font-semibold uppercase tracking-wider text-[#EADCE7]">Vault</h3>
              </div>
            </div>

            {/* Navigation */}
            <div className="flex flex-col gap-2 p-4">
              <button
                onClick={() => {
                  setActiveView('list')
                  resetForm()
                }}
                className={`rounded-lg px-4 py-2 text-left text-sm transition-colors ${
                  activeView === 'list'
                    ? 'bg-[#F692C8]/20 text-[#EADCE7]'
                    : 'text-[#D6B5CB] hover:bg-[#613053]/30'
                }`}
              >
                🔐 All Passwords
              </button>
              <button
                onClick={() => {
                  resetForm()
                  setActiveView('add')
                }}
                className={`rounded-lg px-4 py-2 text-left text-sm transition-colors ${
                  activeView === 'add'
                    ? 'bg-[#F692C8]/20 text-[#EADCE7]'
                    : 'text-[#D6B5CB] hover:bg-[#613053]/30'
                }`}
              >
                ➕ Add Password
              </button>
              <button
                onClick={() => setActiveView('generate')}
                className={`rounded-lg px-4 py-2 text-left text-sm transition-colors ${
                  activeView === 'generate'
                    ? 'bg-[#F692C8]/20 text-[#EADCE7]'
                    : 'text-[#D6B5CB] hover:bg-[#613053]/30'
                }`}
              >
                🔄 Generator
              </button>
            </div>

            {/* Stats */}
            <div className="mt-auto border-t border-[#F692C8]/20 p-4">
              <div className="text-xs text-[#D6B5CB]">
                <div className="mb-1">Total Passwords:</div>
                <div className="text-2xl font-bold text-[#F692C8]">{entries.length}</div>
              </div>
            </div>
          </div>

          {/* Main Content */}
          <div className="flex flex-1 flex-col">
            {/* Title Bar */}
            <div className="flex items-center justify-center border-b border-[#F692C8]/20 bg-gradient-to-r from-[#613053]/80 to-[#7C4964]/80 px-6 py-3 backdrop-blur-sm">
              <div className="flex items-center gap-3">
                <svg className="h-6 w-6 text-[#EADCE7]" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M18 8h-1V6c0-2.76-2.24-5-5-5S7 3.24 7 6v2H6c-1.1 0-2 .9-2 2v10c0 1.1.9 2 2 2h12c1.1 0 2-.9 2-2V10c0-1.1-.9-2-2-2zM9 6c0-1.66 1.34-3 3-3s3 1.34 3 3v2H9V6zm9 14H6V10h12v10zm-6-3c1.1 0 2-.9 2-2s-.9-2-2-2-2 .9-2 2 .9 2 2 2z" />
                </svg>
                <span className="font-semibold text-[#EADCE7]">Password Vault</span>
              </div>
            </div>

            {/* Error Message */}
            {error && (
              <div className="border-b border-red-500/20 bg-red-500/10 px-6 py-3">
                <p className="text-sm text-red-300">{error}</p>
              </div>
            )}

            {/* Content Area */}
            <div className="flex-1 overflow-y-auto p-6">
              {activeView === 'list' && (
                <div>
                  {/* Search */}
                  <div className="mb-4">
                    <input
                      type="text"
                      value={search}
                      onChange={(e) => handleSearch(e.target.value)}
                      placeholder="Search passwords..."
                      className="w-full rounded-lg border border-[#F692C8]/30 bg-[#1E0D1C]/50 px-4 py-2 text-[#EADCE7] outline-none transition-colors placeholder:text-[#613053] focus:border-[#F692C8]"
                    />
                  </div>

                  {/* Password List */}
                  {loading ? (
                    <div className="flex items-center justify-center p-8">
                      <div className="h-8 w-8 animate-spin rounded-full border-2 border-[#F692C8] border-t-transparent"></div>
                    </div>
                  ) : entries.length === 0 ? (
                    <div className="p-8 text-center">
                      <svg className="mx-auto mb-4 h-16 w-16 text-[#613053]" viewBox="0 0 24 24" fill="currentColor">
                        <path d="M18 8h-1V6c0-2.76-2.24-5-5-5S7 3.24 7 6v2H6c-1.1 0-2 .9-2 2v10c0 1.1.9 2 2 2h12c1.1 0 2-.9 2-2V10c0-1.1-.9-2-2-2zM9 6c0-1.66 1.34-3 3-3s3 1.34 3 3v2H9V6zm9 14H6V10h12v10zm-6-3c1.1 0 2-.9 2-2s-.9-2-2-2-2 .9-2 2 .9 2 2 2z" />
                      </svg>
                      <h3 className="mb-2 text-lg font-semibold text-[#D6B5CB]">No Passwords Yet</h3>
                      <p className="text-sm text-[#613053]">
                        {search ? 'No passwords match your search' : 'Add your first password to get started'}
                      </p>
                    </div>
                  ) : (
                    <div className="space-y-3">
                      {entries.map((entry) => (
                        <PasswordCard
                          key={entry.id}
                          entry={entry}
                          onEdit={startEdit}
                          onDelete={handleDelete}
                          onCopy={copyToClipboard}
                        />
                      ))}
                    </div>
                  )}
                </div>
              )}

              {(activeView === 'add' || activeView === 'edit') && (
                <PasswordForm
                  formData={formData}
                  passwordStrength={passwordStrength}
                  isEditing={!!editingEntry}
                  onSubmit={handleSubmit}
                  onChange={handleFormChange}
                  onPasswordChange={handlePasswordChange}
                  onCancel={() => {
                    resetForm()
                    setActiveView('list')
                  }}
                  onGenerateClick={() => setActiveView('generate')}
                />
              )}

              {activeView === 'generate' && (
                <PasswordGenerator
                  generatedPassword={generatedPassword}
                  passwordStrength={passwordStrength}
                  options={generatorOptions}
                  onOptionsChange={setGeneratorOptions}
                  onGenerate={generatePassword}
                  onUsePassword={useGeneratedPassword}
                  onCopy={copyToClipboard}
                />
              )}
            </div>
          </div>
        </div>
      </div>
    </>
  )
}
