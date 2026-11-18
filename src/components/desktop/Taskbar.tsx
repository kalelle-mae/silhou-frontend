interface TaskbarProps {
  activeWindow: string | null
  minimizedWindows: string[]
  username: string
  time: Date
  onStartClick: () => void
  onWindowRestore: (windowId: string) => void
}

export const Taskbar = ({ activeWindow, minimizedWindows, time, onStartClick, onWindowRestore }: TaskbarProps) => {
  return (
    <div className="absolute bottom-0 left-0 right-0 z-50 flex h-14 items-center justify-between border-t border-[#F692C8]/40 bg-gradient-to-r from-[#613053]/95 via-[#7C4964]/95 to-[#613053]/95 px-4 shadow-2xl backdrop-blur-md">
      {/* Start Button */}
      <button 
        onClick={onStartClick}
        className="flex items-center justify-center rounded-lg bg-[#F692C8]/20 p-2.5 shadow-md transition-all hover:bg-[#F692C8]/30 active:scale-95"
      >
        <svg className="h-5 w-5 text-[#EADCE7]" viewBox="0 0 24 24" fill="currentColor">
          <path d="M3 3h8v8H3V3zm10 0h8v8h-8V3zM3 13h8v8H3v-8zm10 0h8v8h-8v-8z"/>
        </svg>
      </button>

      {/* Active Windows */}
      <div className="flex flex-1 gap-2 px-4">
        {activeWindow && (
          <button
            onClick={() => onWindowRestore(activeWindow)}
            className={`flex items-center gap-2 rounded-lg px-4 py-2 text-sm font-medium shadow backdrop-blur-sm transition-all ${
              minimizedWindows.includes(activeWindow)
                ? 'bg-[#613053]/50 text-[#D6B5CB]'
                : 'bg-[#F692C8]/20 text-[#EADCE7]'
            }`}
          >
            {activeWindow === 'vault' && '🔐'}
            {activeWindow === 'terminal' && '💻'}
            {activeWindow === 'files' && '📁'}
            <span className="hidden capitalize sm:inline">
              {activeWindow === 'vault' ? 'Password Vault' : activeWindow}
            </span>
          </button>
        )}
        {minimizedWindows.map((windowId) => (
          windowId !== activeWindow && (
            <button
              key={windowId}
              onClick={() => onWindowRestore(windowId)}
              className="flex items-center gap-2 rounded-lg bg-[#613053]/50 px-4 py-2 text-sm font-medium text-[#D6B5CB] shadow backdrop-blur-sm transition-all hover:bg-[#613053]"
            >
              {windowId === 'vault' && '🔐'}
              {windowId === 'terminal' && '💻'}
              {windowId === 'files' && '📁'}
              <span className="hidden capitalize sm:inline">
                {windowId === 'vault' ? 'Password Vault' : windowId}
              </span>
            </button>
          )
        ))}
      </div>

      {/* System Tray */}
      <div className="flex items-center gap-3">
        {/* Clock */}
        <div className="rounded-lg bg-[#F692C8]/20 px-3 py-1.5 text-sm font-medium text-[#EADCE7] shadow backdrop-blur-sm">
          {time.toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit' })}
        </div>
      </div>
    </div>
  )
}
