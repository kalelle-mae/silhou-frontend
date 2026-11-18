import { PasswordGenerateOptions } from '../../../services/passwords'

interface PasswordGeneratorProps {
  generatedPassword: string
  passwordStrength: number
  options: PasswordGenerateOptions
  onOptionsChange: (options: PasswordGenerateOptions) => void
  onGenerate: () => void
  onUsePassword: () => void
  onCopy: (text: string, field: string) => void
}

export const PasswordGenerator = ({
  generatedPassword,
  passwordStrength,
  options,
  onOptionsChange,
  onGenerate,
  onUsePassword,
  onCopy,
}: PasswordGeneratorProps) => {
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
    <div className="space-y-4">
      <h3 className="text-lg font-semibold text-[#EADCE7]">Password Generator</h3>

      {/* Generated Password Display */}
      <div className="rounded-lg border border-[#F692C8]/30 bg-[#1E0D1C]/50 p-4">
        <div className="mb-2 flex items-center justify-between">
          <input
            type="text"
            value={generatedPassword}
            readOnly
            placeholder="Click Generate to create password"
            className="flex-1 bg-transparent font-mono text-lg text-[#EADCE7] outline-none"
          />
          {generatedPassword && (
            <button
              onClick={() => onCopy(generatedPassword, 'Password')}
              className="rounded p-2 text-[#F692C8] transition-colors hover:bg-[#F692C8]/20"
            >
              <svg className="h-5 w-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <rect x="9" y="9" width="13" height="13" rx="2" ry="2" />
                <path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1" />
              </svg>
            </button>
          )}
        </div>

        {generatedPassword && (
          <div>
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

      {/* Generator Options */}
      <div className="space-y-3">
        <div>
          <label className="mb-2 flex items-center justify-between text-sm text-[#D6B5CB]">
            <span>Length: {options.length}</span>
          </label>
          <input
            type="range"
            min="8"
            max="32"
            value={options.length}
            onChange={(e) => onOptionsChange({ ...options, length: +e.target.value })}
            className="w-full"
          />
        </div>

        <label className="flex items-center gap-2 text-sm text-[#D6B5CB]">
          <input
            type="checkbox"
            checked={options.includeUppercase}
            onChange={(e) => onOptionsChange({ ...options, includeUppercase: e.target.checked })}
            className="h-4 w-4"
          />
          Uppercase (A-Z)
        </label>

        <label className="flex items-center gap-2 text-sm text-[#D6B5CB]">
          <input
            type="checkbox"
            checked={options.includeLowercase}
            onChange={(e) => onOptionsChange({ ...options, includeLowercase: e.target.checked })}
            className="h-4 w-4"
          />
          Lowercase (a-z)
        </label>

        <label className="flex items-center gap-2 text-sm text-[#D6B5CB]">
          <input
            type="checkbox"
            checked={options.includeNumbers}
            onChange={(e) => onOptionsChange({ ...options, includeNumbers: e.target.checked })}
            className="h-4 w-4"
          />
          Numbers (0-9)
        </label>

        <label className="flex items-center gap-2 text-sm text-[#D6B5CB]">
          <input
            type="checkbox"
            checked={options.includeSymbols}
            onChange={(e) => onOptionsChange({ ...options, includeSymbols: e.target.checked })}
            className="h-4 w-4"
          />
          Symbols (!@#$%)
        </label>
      </div>

      {/* Actions */}
      <div className="flex gap-3">
        <button
          onClick={onGenerate}
          className="flex-1 rounded-lg bg-gradient-to-r from-[#F692C8] to-[#7C4964] px-6 py-2 font-semibold text-[#1E0D1C] transition-transform hover:scale-105"
        >
          🔄 Generate New
        </button>
        {generatedPassword && (
          <button
            onClick={onUsePassword}
            className="rounded-lg border border-[#F692C8]/30 px-6 py-2 text-[#F692C8] transition-colors hover:bg-[#F692C8]/10"
          >
            Use This
          </button>
        )}
      </div>
    </div>
  )
}
