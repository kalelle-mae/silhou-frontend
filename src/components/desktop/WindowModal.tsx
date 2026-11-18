interface WindowModalProps {
  isOpen: boolean
  type: 'vault' | 'terminal'
  onClose: () => void
}

const LockIcon = ({ className = '' }: { className?: string }) => (
  <svg className={className} viewBox="0 0 24 24" fill="currentColor">
    <path d="M12 1C8.676 1 6 3.676 6 7v3H5c-1.103 0-2 .897-2 2v9c0 1.103.897 2 2 2h14c1.103 0 2-.897 2-2v-9c0-1.103-.897-2-2-2h-1V7c0-3.324-2.676-6-6-6zm6 12v7H6v-7h12zm-8-3V7c0-2.206 1.794-4 4-4s4 1.794 4 4v3H10zm2 4c-.551 0-1 .449-1 1v2c0 .551.449 1 1 1s1-.449 1-1v-2c0-.551-.449-1-1-1z"/>
  </svg>
)

const TerminalIcon = ({ className = '' }: { className?: string }) => (
  <svg className={className} viewBox="0 0 24 24" fill="currentColor">
    <path d="M20 4H4c-1.103 0-2 .897-2 2v12c0 1.103.897 2 2 2h16c1.103 0 2-.897 2-2V6c0-1.103-.897-2-2-2zM4 18V6h16l.002 12H4z"/>
    <path d="M7 9h2v2H7zm3 0h2v2h-2zm3 0h2v2h-2z"/>
  </svg>
)

export const WindowModal = ({ isOpen, type, onClose }: WindowModalProps) => {
  if (!isOpen) return null

  const isVault = type === 'vault'
  const Icon = isVault ? LockIcon : TerminalIcon
  const title = isVault ? 'Password Vault' : 'Terminal'
  const description = isVault ? 'Your secure password manager' : 'Command line interface'

  return (
    <div className="absolute left-1/2 top-1/2 z-40 w-full max-w-2xl -translate-x-1/2 -translate-y-1/2 transform">
      <div className="overflow-hidden rounded-xl border border-purple-500/30 bg-gradient-to-b from-purple-900/95 to-indigo-900/95 shadow-2xl backdrop-blur-xl">
        {/* Window Title Bar */}
        <div className="flex items-center justify-between border-b border-purple-500/30 bg-gradient-to-r from-purple-800/80 to-indigo-800/80 px-4 py-3 backdrop-blur-sm">
          <div className="flex items-center gap-3">
            <Icon className="h-6 w-6 text-white" />
            <span className="font-semibold text-white">{title}</span>
          </div>
          <button
            onClick={onClose}
            className="flex h-7 w-7 items-center justify-center rounded-lg bg-red-500/80 text-lg font-bold text-white transition-colors hover:bg-red-600"
          >
            ×
          </button>
        </div>

        {/* Window Content */}
        <div className="flex h-96 items-center justify-center p-8">
          <div className="text-center">
            <Icon className="mx-auto mb-6 h-20 w-20 text-purple-300" />
            <h2 className="mb-3 text-2xl font-bold text-white">{title}</h2>
            <p className="mb-2 text-purple-200">{description}</p>
            <p className="mt-6 text-sm text-purple-400">Coming soon...</p>
          </div>
        </div>
      </div>
    </div>
  )
}
