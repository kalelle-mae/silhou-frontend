import { useState } from 'react'

interface StartMenuProps {
  isOpen: boolean
  username: string
  apps: Array<{
    id: string
    name: string
    IconComponent: React.FC<{ className?: string }>
    component?: string
  }>
  onClose: () => void
  onAppClick: (app: { component?: string }) => void
  onLogout: () => void
}

export const StartMenu = ({ isOpen, username, apps, onClose, onAppClick, onLogout }: StartMenuProps) => {
  const [searchQuery, setSearchQuery] = useState('')

  if (!isOpen) return null

  // Filter apps based on search query
  const filteredApps = apps.filter(app =>
    app.name.toLowerCase().includes(searchQuery.toLowerCase())
  )

  return (
    <>
      {/* Backdrop */}
      <div 
        className="fixed inset-0 z-40 bg-black/20 backdrop-blur-sm"
        onClick={onClose}
      />
      
      {/* Start Menu Panel */}
      <div className="absolute bottom-16 left-4 z-50 w-[600px] animate-slide-up rounded-xl border border-purple-500/30 bg-gradient-to-b from-purple-900/98 to-indigo-950/98 shadow-2xl backdrop-blur-xl">
        {/* Search Bar */}
        <div className="border-b border-purple-500/20 p-4">
          <div className="flex items-center gap-3 rounded-lg bg-purple-950/50 px-4 py-2.5">
            <svg className="h-5 w-5 text-purple-300" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <circle cx="11" cy="11" r="8"/>
              <path d="m21 21-4.35-4.35"/>
            </svg>
            <input 
              type="text" 
              placeholder="Search for apps, settings, and documents"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="flex-1 bg-transparent text-sm text-white outline-none placeholder:text-purple-400"
            />
            {searchQuery && (
              <button
                onClick={() => setSearchQuery('')}
                className="text-purple-300 hover:text-white"
              >
                <svg className="h-4 w-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M18 6L6 18M6 6l12 12"/>
                </svg>
              </button>
            )}
          </div>
        </div>

        {/* Pinned Apps */}
        <div className="p-6">
          <div className="mb-4 flex items-center justify-between">
            <h3 className="text-sm font-semibold text-white">
              {searchQuery ? `Search Results (${filteredApps.length})` : 'Pinned'}
            </h3>
            {!searchQuery && <button className="text-xs text-purple-300 hover:text-white">Show all →</button>}
          </div>
          
          {filteredApps.length === 0 ? (
            <div className="py-8 text-center">
              <p className="text-sm text-purple-300">No apps found matching "{searchQuery}"</p>
            </div>
          ) : (
            <div className="grid grid-cols-6 gap-4">
              {filteredApps.map((app) => (
                <button
                  key={app.id}
                  onClick={() => {
                    onAppClick(app)
                    setSearchQuery('')
                  }}
                  className="group flex flex-col items-center gap-2 rounded-lg p-3 transition-all hover:bg-purple-800/30"
                >
                  <app.IconComponent className="h-10 w-10 text-white transition-transform group-hover:scale-110" />
                  <span className="text-xs text-white">{app.name}</span>
                </button>
              ))}
            </div>
          )}
        </div>

        {/* Footer with User & Logout */}
        <div className="flex items-center justify-between border-t border-purple-500/20 p-4">
          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-full bg-gradient-to-br from-purple-500 to-pink-500">
              <svg className="h-6 w-6 text-white" viewBox="0 0 24 24" fill="currentColor">
                <path d="M12 2C6.579 2 2 6.579 2 12s4.579 10 10 10 10-4.579 10-10S17.421 2 12 2zm0 5c1.727 0 3 1.272 3 3s-1.273 3-3 3c-1.726 0-3-1.272-3-3s1.274-3 3-3zm-5.106 9.772c.897-1.32 2.393-2.2 4.106-2.2h2c1.714 0 3.209.88 4.106 2.2C15.828 18.14 14.015 19 12 19s-3.828-.86-5.106-2.228z"/>
              </svg>
            </div>
            <div>
              <p className="text-sm font-semibold text-white">{username}</p>
              <p className="text-xs text-purple-300">Online</p>
            </div>
          </div>
          
          <button
            onClick={onLogout}
            className="flex items-center gap-2 rounded-lg bg-red-600/80 px-4 py-2 text-sm font-semibold text-white transition-all hover:bg-red-700"
          >
            <svg className="h-4 w-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4"/>
              <polyline points="16 17 21 12 16 7"/>
              <line x1="21" y1="12" x2="9" y2="12"/>
            </svg>
            Logout
          </button>
        </div>
      </div>
    </>
  )
}
