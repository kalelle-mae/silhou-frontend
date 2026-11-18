interface TaskbarProps {
  activeWindow: string | null
  username: string
  time: Date
  onStartClick: () => void
}

export const Taskbar = ({ activeWindow, username, time, onStartClick }: TaskbarProps) => {
  return (
    <div className="absolute bottom-0 left-0 right-0 z-50 flex h-14 items-center justify-between border-t border-purple-500/30 bg-gradient-to-r from-purple-900/95 via-indigo-900/95 to-purple-900/95 px-4 shadow-2xl backdrop-blur-md">
      {/* Start Button */}
      <button 
        onClick={onStartClick}
        className="flex items-center justify-center rounded-lg bg-purple-700/80 p-2.5 shadow-md transition-all hover:bg-purple-600/80 active:scale-95"
      >
        <svg className="h-5 w-5 text-white" viewBox="0 0 24 24" fill="currentColor">
          <path d="M3 3h8v8H3V3zm10 0h8v8h-8V3zM3 13h8v8H3v-8zm10 0h8v8h-8v-8z"/>
        </svg>
      </button>

      {/* Active Windows */}
      <div className="flex flex-1 gap-2 px-4">
        {activeWindow && (
          <div className="flex items-center gap-2 rounded-lg bg-purple-700/60 px-4 py-2 text-sm font-medium text-white shadow backdrop-blur-sm">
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
        {/* User info */}
        <div className="hidden items-center gap-2 rounded-lg bg-purple-700/60 px-3 py-1.5 backdrop-blur-sm md:flex">
          <svg className="h-4 w-4 text-white" viewBox="0 0 24 24" fill="currentColor">
            <path d="M12 2C6.579 2 2 6.579 2 12s4.579 10 10 10 10-4.579 10-10S17.421 2 12 2zm0 5c1.727 0 3 1.272 3 3s-1.273 3-3 3c-1.726 0-3-1.272-3-3s1.274-3 3-3zm-5.106 9.772c.897-1.32 2.393-2.2 4.106-2.2h2c1.714 0 3.209.88 4.106 2.2C15.828 18.14 14.015 19 12 19s-3.828-.86-5.106-2.228z"/>
          </svg>
          <span className="text-sm font-medium text-white">{username}</span>
        </div>

        {/* Clock */}
        <div className="rounded-lg bg-purple-700/60 px-3 py-1.5 text-sm font-medium text-white shadow backdrop-blur-sm">
          {time.toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit' })}
        </div>
      </div>
    </div>
  )
}
