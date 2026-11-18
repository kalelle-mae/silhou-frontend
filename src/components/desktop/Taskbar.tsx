interface TaskbarProps {
  activeWindow: string | null
  username: string
  time: Date
  onStartClick: () => void
}

export const Taskbar = ({ activeWindow, time, onStartClick }: TaskbarProps) => {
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
          <div className="flex items-center gap-2 rounded-lg bg-[#F692C8]/20 px-4 py-2 text-sm font-medium text-[#EADCE7] shadow backdrop-blur-sm">
            {activeWindow === 'vault' ? (
              <>
                <svg className="h-4 w-4" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M12 1C8.676 1 6 3.676 6 7v3H5c-1.103 0-2 .897-2 2v9c0 1.103.897 2 2 2h14c1.103 0 2-.897 2-2v-9c0-1.103-.897-2-2-2h-1V7c0-3.324-2.676-6-6-6zm6 12v7H6v-7h12zm-8-3V7c0-2.206 1.794-4 4-4s4 1.794 4 4v3H10zm2 4c-.551 0-1 .449-1 1v2c0 .551.449 1 1 1s1-.449 1-1v-2c0-.551-.449-1-1-1z"/>
                </svg>
                <span className="hidden sm:inline">Password Vault</span>
              </>
            ) : (
              <>
                <svg className="h-4 w-4" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M20 4H4c-1.103 0-2 .897-2 2v12c0 1.103.897 2 2 2h16c1.103 0 2-.897 2-2V6c0-1.103-.897-2-2-2zM4 18V6h16l.002 12H4z"/>
                  <path d="M7 9h2v2H7zm3 0h2v2h-2zm3 0h2v2h-2z"/>
                </svg>
                <span className="hidden sm:inline">Terminal</span>
              </>
            )}
          </div>
        )}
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
