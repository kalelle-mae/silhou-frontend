import { useState } from 'react'
import { PasswordEntry } from '../../../services/passwords'

interface PasswordCardProps {
  entry: PasswordEntry
  onEdit: (entry: PasswordEntry) => void
  onDelete: (id: number, name: string) => void
  onCopy: (text: string, field: string) => void
}

export const PasswordCard = ({ entry, onEdit, onDelete, onCopy }: PasswordCardProps) => {
  const [showPassword, setShowPassword] = useState(false)

  return (
    <div className="rounded-lg border border-[#F692C8]/20 bg-[#320F30]/50 p-4 transition-all hover:border-[#F692C8]/40">
      <div className="mb-3 flex items-start justify-between">
        <div className="flex items-center gap-3">
          <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-[#F692C8]/20">
            <svg className="h-5 w-5 text-[#F692C8]" viewBox="0 0 24 24" fill="currentColor">
              <path d="M18 8h-1V6c0-2.76-2.24-5-5-5S7 3.24 7 6v2H6c-1.1 0-2 .9-2 2v10c0 1.1.9 2 2 2h12c1.1 0 2-.9 2-2V10c0-1.1-.9-2-2-2zm-6 9c-1.1 0-2-.9-2-2s.9-2 2-2 2 .9 2 2-.9 2-2 2zM9 8V6c0-1.66 1.34-3 3-3s3 1.34 3 3v2H9z" />
            </svg>
          </div>
          <div>
            <h4 className="font-semibold text-[#EADCE7]">{entry.name}</h4>
          </div>
        </div>
        <div className="flex gap-2">
          <button
            onClick={() => onEdit(entry)}
            className="rounded p-1 text-[#F692C8] transition-colors hover:bg-[#F692C8]/20"
            title="Edit"
          >
            <svg className="h-4 w-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7" />
              <path d="M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z" />
            </svg>
          </button>
          <button
            onClick={() => onDelete(entry.id, entry.name)}
            className="rounded p-1 text-red-400 transition-colors hover:bg-red-500/20"
            title="Delete"
          >
            <svg className="h-4 w-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M3 6h18m-2 0v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2" />
            </svg>
          </button>
        </div>
      </div>

      <div className="space-y-2 text-sm">
        {entry.email && (
          <div className="flex items-center justify-between rounded bg-[#1E0D1C]/50 p-2">
            <div>
              <div className="text-xs text-[#D6B5CB]">Email</div>
              <div className="text-[#EADCE7]">{entry.email}</div>
            </div>
            <button
              onClick={() => onCopy(entry.email!, 'Email')}
              className="rounded p-1 text-[#F692C8] transition-colors hover:bg-[#F692C8]/20"
              title="Copy"
            >
              <svg className="h-4 w-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <rect x="9" y="9" width="13" height="13" rx="2" ry="2" />
                <path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1" />
              </svg>
            </button>
          </div>
        )}

        {entry.username && (
          <div className="flex items-center justify-between rounded bg-[#1E0D1C]/50 p-2">
            <div>
              <div className="text-xs text-[#D6B5CB]">Username</div>
              <div className="text-[#EADCE7]">{entry.username}</div>
            </div>
            <button
              onClick={() => onCopy(entry.username!, 'Username')}
              className="rounded p-1 text-[#F692C8] transition-colors hover:bg-[#F692C8]/20"
              title="Copy"
            >
              <svg className="h-4 w-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <rect x="9" y="9" width="13" height="13" rx="2" ry="2" />
                <path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1" />
              </svg>
            </button>
          </div>
        )}

        <div className="flex items-center justify-between rounded bg-[#1E0D1C]/50 p-2">
          <div className="flex-1">
            <div className="text-xs text-[#D6B5CB]">Password</div>
            <div className="font-mono text-[#EADCE7]">
              {showPassword ? entry.password : '••••••••••••'}
            </div>
          </div>
          <div className="flex gap-1">
            <button
              onClick={() => setShowPassword(!showPassword)}
              className="rounded p-1 text-[#F692C8] transition-colors hover:bg-[#F692C8]/20"
              title={showPassword ? 'Hide' : 'Show'}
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
              onClick={() => onCopy(entry.password, 'Password')}
              className="rounded p-1 text-[#F692C8] transition-colors hover:bg-[#F692C8]/20"
              title="Copy"
            >
              <svg className="h-4 w-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <rect x="9" y="9" width="13" height="13" rx="2" ry="2" />
                <path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1" />
              </svg>
            </button>
          </div>
        </div>

        {entry.notes && (
          <div className="rounded bg-[#1E0D1C]/50 p-2">
            <div className="text-xs text-[#D6B5CB]">Notes</div>
            <div className="text-[#EADCE7]">{entry.notes}</div>
          </div>
        )}
      </div>
    </div>
  )
}
