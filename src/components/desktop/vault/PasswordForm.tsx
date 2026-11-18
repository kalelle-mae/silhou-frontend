import { useState } from 'react'

interface PasswordFormProps {
  formData: {
    name: string
    email: string
    username: string
    password: string
    notes: string
  }
  passwordStrength: number
  isEditing: boolean
  error?: string
  onSubmit: (e: React.FormEvent) => void
  onChange: (field: string, value: string) => void
  onPasswordChange: (password: string) => void
  onCancel: () => void
  onGenerateClick: () => void
}

export const PasswordForm = ({
  formData,
  passwordStrength,
  isEditing,
  onSubmit,
  onChange,
  onPasswordChange,
  onCancel,
  onGenerateClick,
}: PasswordFormProps) => {
  const [errors, setErrors] = useState({
    name: '',
    email: '',
    password: '',
  })
  const [showPassword, setShowPassword] = useState(false)

  const validateField = (field: string, value: string) => {
    let error = ''
    
    switch (field) {
      case 'name':
        if (!value.trim()) {
          error = 'Name is required'
        } else if (value.length > 150) {
          error = 'Name must be 150 characters or less'
        }
        break
      case 'email':
        if (value && !value.includes('@')) {
          error = 'Please enter a valid email address'
        } else if (value.length > 255) {
          error = 'Email must be 255 characters or less'
        }
        break
      case 'password':
        if (!value) {
          error = 'Password is required'
        }
        // No other validation - we store passwords from other services as-is
        break
    }
    
    setErrors(prev => ({ ...prev, [field]: error }))
    return error
  }

  const handleFieldChange = (field: string, value: string) => {
    onChange(field, value)
    validateField(field, value)
  }

  const handlePasswordFieldChange = (value: string) => {
    onPasswordChange(value)
    validateField('password', value)
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()

    // Validate all fields
    const nameError = validateField('name', formData.name)
    const emailError = validateField('email', formData.email)
    const passwordError = validateField('password', formData.password)

    // Check if any errors exist
    if (nameError || emailError || passwordError) {
      return
    }

    onSubmit(e)
  }

  const getStrengthColor = () => {
    if (passwordStrength >= 71) return '#22c55e'
    if (passwordStrength >= 41) return '#f59e0b'
    return '#ef4444'
  }

  const getStrengthLabel = () => {
    if (passwordStrength >= 71) return 'Strong'
    if (passwordStrength >= 41) return 'Medium'
    return 'Weak'
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <h3 className="text-lg font-semibold text-[#EADCE7]">
        {isEditing ? 'Edit Password' : 'Add New Password'}
      </h3>

      <div>
        <label className="mb-1 block text-sm text-[#D6B5CB]">
          Name <span className="text-red-400">*</span>
        </label>
        <input
          type="text"
          value={formData.name}
          onChange={(e) => handleFieldChange('name', e.target.value)}
          onBlur={(e) => validateField('name', e.target.value)}
          placeholder="e.g., Gmail, Netflix, Instagram"
          className={`w-full rounded-lg border ${
            errors.name ? 'border-red-500' : 'border-[#F692C8]/30'
          } bg-[#1E0D1C]/50 px-4 py-2 text-[#EADCE7] outline-none transition-colors placeholder:text-[#613053] focus:border-[#F692C8]`}
          required
        />
        {errors.name && <p className="mt-1 text-xs text-red-400">{errors.name}</p>}
      </div>

      <div>
        <label className="mb-1 block text-sm text-[#D6B5CB]">Email</label>
        <input
          type="email"
          value={formData.email}
          onChange={(e) => handleFieldChange('email', e.target.value)}
          onBlur={(e) => validateField('email', e.target.value)}
          placeholder="your@email.com"
          className={`w-full rounded-lg border ${
            errors.email ? 'border-red-500' : 'border-[#F692C8]/30'
          } bg-[#1E0D1C]/50 px-4 py-2 text-[#EADCE7] outline-none transition-colors placeholder:text-[#613053] focus:border-[#F692C8]`}
        />
        {errors.email && <p className="mt-1 text-xs text-red-400">{errors.email}</p>}
      </div>

      <div>
        <label className="mb-1 block text-sm text-[#D6B5CB]">Username</label>
        <input
          type="text"
          value={formData.username}
          onChange={(e) => handleFieldChange('username', e.target.value)}
          placeholder="username"
          className="w-full rounded-lg border border-[#F692C8]/30 bg-[#1E0D1C]/50 px-4 py-2 text-[#EADCE7] outline-none transition-colors placeholder:text-[#613053] focus:border-[#F692C8]"
        />
      </div>

      <div>
        <label className="mb-1 block text-sm text-[#D6B5CB]">
          Password <span className="text-red-400">*</span>
        </label>
        <div className="relative">
          <input
            type={showPassword ? 'text' : 'password'}
            value={formData.password}
            onChange={(e) => handlePasswordFieldChange(e.target.value)}
            onBlur={(e) => validateField('password', e.target.value)}
            placeholder="••••••••"
            className={`w-full rounded-lg border ${
              errors.password ? 'border-red-500' : 'border-[#F692C8]/30'
            } bg-[#1E0D1C]/50 px-4 py-2 pr-24 text-[#EADCE7] outline-none transition-colors placeholder:text-[#613053] focus:border-[#F692C8]`}
            required
          />
          <div className="absolute right-2 top-1/2 flex -translate-y-1/2 gap-1">
            <button
              type="button"
              onClick={() => setShowPassword(!showPassword)}
              className="rounded p-1 text-[#F692C8] transition-colors hover:bg-[#F692C8]/20"
              title={showPassword ? 'Hide password' : 'Show password'}
            >
              {showPassword ? (
                <svg className="h-4 w-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M17.94 17.94A10.07 10.07 0 0 1 12 20c-7 0-11-8-11-8a18.45 18.45 0 0 1 5.06-5.94M9.9 4.24A9.12 9.12 0 0 1 12 4c7 0 11 8 11 8a18.5 18.5 0 0 1-2.16 3.19m-6.72-1.07a3 3 0 1 1-4.24-4.24" />
                  <line x1="1" y1="1" x2="23" y2="23" />
                </svg>
              ) : (
                <svg className="h-4 w-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z" />
                  <circle cx="12" cy="12" r="3" />
                </svg>
              )}
            </button>
            <button
              type="button"
              onClick={onGenerateClick}
              className="rounded px-2 py-1 text-xs text-[#F692C8] transition-colors hover:bg-[#F692C8]/20"
            >
              Generate
            </button>
          </div>
        </div>
        {errors.password && <p className="mt-1 text-xs text-red-400">{errors.password}</p>}
        {formData.password && !errors.password && (
          <div className="mt-2">
            <div className="mb-1 flex items-center justify-between text-xs">
              <span className="text-[#D6B5CB]">Strength</span>
              <span style={{ color: getStrengthColor() }}>
                {getStrengthLabel()} ({passwordStrength}/100)
              </span>
            </div>
            <div className="h-2 w-full overflow-hidden rounded-full bg-[#1E0D1C]/50">
              <div
                className="h-full transition-all"
                style={{
                  width: `${passwordStrength}%`,
                  backgroundColor: getStrengthColor(),
                }}
              />
            </div>
          </div>
        )}
      </div>

      <div>
        <label className="mb-1 block text-sm text-[#D6B5CB]">Notes</label>
        <textarea
          value={formData.notes}
          onChange={(e) => handleFieldChange('notes', e.target.value)}
          placeholder="Additional notes..."
          rows={3}
          className="w-full resize-none rounded-lg border border-[#F692C8]/30 bg-[#1E0D1C]/50 px-4 py-2 text-[#EADCE7] outline-none transition-colors placeholder:text-[#613053] focus:border-[#F692C8]"
        />
      </div>

      <div className="flex gap-3">
        <button
          type="submit"
          className="flex-1 rounded-lg bg-gradient-to-r from-[#F692C8] to-[#7C4964] px-6 py-2 font-semibold text-[#1E0D1C] transition-transform hover:scale-105"
        >
          {isEditing ? 'Update' : 'Save'} Password
        </button>
        <button
          type="button"
          onClick={onCancel}
          className="rounded-lg border border-[#F692C8]/30 px-6 py-2 text-[#F692C8] transition-colors hover:bg-[#F692C8]/10"
        >
          Cancel
        </button>
      </div>
    </form>
  )
}
