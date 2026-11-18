import { useState } from 'react'
import { useAuth } from '../context/AuthContext'
import { StartMenu } from '../components/desktop/StartMenu'
import { Taskbar } from '../components/desktop/Taskbar'
import { WindowModal } from '../components/desktop/WindowModal'
import { DesktopIcon } from '../components/desktop/DesktopIcon'
import { FileManager } from '../components/desktop/FileManager'
import { Terminal } from '../components/desktop/Terminal'
import { PasswordVault } from '../components/desktop/PasswordVault'
import {
  LockIcon,
  TerminalIcon,
  FolderIcon,
  SettingsIcon,
  HelpIcon,
} from '../components/desktop/icons'

interface DesktopIconType {
  id: string
  name: string
  component?: string
  IconComponent: React.FC<{ className?: string }>
}

const desktopIcons: DesktopIconType[] = [
  { id: 'vault', name: 'Password Vault', component: 'vault', IconComponent: LockIcon },
  { id: 'terminal', name: 'Terminal', component: 'terminal', IconComponent: TerminalIcon },
  { id: 'files', name: 'Files', component: 'files', IconComponent: FolderIcon },
  { id: 'settings', name: 'Settings', IconComponent: SettingsIcon },
  { id: 'help', name: 'Help', IconComponent: HelpIcon },
]

const Desktop = () => {
  const { user, logout } = useAuth()
  const [time, setTime] = useState(new Date())
  const [activeWindow, setActiveWindow] = useState<string | null>(null)
  const [minimizedWindows, setMinimizedWindows] = useState<string[]>([])
  const [maximizedWindows, setMaximizedWindows] = useState<string[]>([])
  const [startMenuOpen, setStartMenuOpen] = useState(false)

  // Update time every second
  useState(() => {
    const timer = setInterval(() => setTime(new Date()), 1000)
    return () => clearInterval(timer)
  })

  const handleLogout = async () => {
    await logout()
    window.location.href = '/login'
  }

  const handleIconClick = (icon: DesktopIconType) => {
    if (icon.component) {
      // If minimized, restore it
      if (minimizedWindows.includes(icon.component)) {
        setMinimizedWindows(minimizedWindows.filter(w => w !== icon.component))
      }
      setActiveWindow(icon.component)
      setStartMenuOpen(false)
    }
  }

  const handleMinimize = (windowId: string) => {
    setMinimizedWindows([...minimizedWindows, windowId])
    setActiveWindow(null) // Clear active window when minimizing
  }

  const handleWindowRestore = (windowId: string) => {
    setMinimizedWindows(minimizedWindows.filter(w => w !== windowId))
    setActiveWindow(windowId)
  }

  const handleMaximize = (windowId: string) => {
    if (maximizedWindows.includes(windowId)) {
      setMaximizedWindows(maximizedWindows.filter(w => w !== windowId))
    } else {
      setMaximizedWindows([...maximizedWindows, windowId])
    }
  }

  const handleWindowClose = (windowId: string) => {
    setActiveWindow(null)
    setMinimizedWindows(minimizedWindows.filter(w => w !== windowId))
    setMaximizedWindows(maximizedWindows.filter(w => w !== windowId))
  }

  const toggleStartMenu = () => {
    setStartMenuOpen(!startMenuOpen)
  }

  const handleAppClick = (app: { component?: string }) => {
    if (app.component) {
      setActiveWindow(app.component)
      setStartMenuOpen(false)
    }
  }

  return (
    <div className="relative h-screen w-full overflow-hidden bg-gradient-to-br from-[#1E0D1C] via-[#320F30] to-[#261326]">
      {/* Animated stars/sparkles */}
      <div className="absolute inset-0 overflow-hidden">
        {[...Array(30)].map((_, i) => (
          <div
            key={i}
            className="absolute animate-pulse rounded-full bg-[#EADCE7]/80"
            style={{
              width: Math.random() * 3 + 1 + 'px',
              height: Math.random() * 3 + 1 + 'px',
              left: Math.random() * 100 + '%',
              top: Math.random() * 80 + '%',
              animationDelay: Math.random() * 3 + 's',
              animationDuration: Math.random() * 3 + 2 + 's',
              boxShadow: '0 0 4px rgba(234, 220, 231, 0.8)',
            }}
          />
        ))}
      </div>

      {/* Subtle grid pattern */}
      <div 
        className="absolute inset-0 opacity-10"
        style={{
          backgroundImage: `
            linear-gradient(rgba(214, 181, 203, 0.1) 1px, transparent 1px),
            linear-gradient(90deg, rgba(214, 181, 203, 0.1) 1px, transparent 1px)
          `,
          backgroundSize: '60px 60px',
        }}
      />

      {/* Enhanced Clouds */}
      <div className="absolute bottom-16 left-0 right-0">
        {/* Cloud 1 - Left */}
        <div className="absolute bottom-0 left-8 flex items-end">
          <div className="h-20 w-32 rounded-full bg-[#D6B5CB]/30 blur-md"></div>
          <div className="absolute left-8 h-24 w-40 rounded-full bg-[#D6B5CB]/25 blur-lg"></div>
          <div className="absolute left-20 h-16 w-28 rounded-full bg-[#EADCE7]/20 blur-md"></div>
        </div>
        
        {/* Cloud 2 - Center Left */}
        <div className="absolute bottom-0 left-1/4 flex items-end">
          <div className="h-16 w-36 rounded-full bg-[#D6B5CB]/25 blur-lg"></div>
          <div className="absolute left-12 h-20 w-32 rounded-full bg-[#EADCE7]/20 blur-md"></div>
        </div>

        {/* Cloud 3 - Center Right */}
        <div className="absolute bottom-0 right-1/3 flex items-end">
          <div className="h-24 w-44 rounded-full bg-[#D6B5CB]/30 blur-xl"></div>
          <div className="absolute left-16 h-20 w-36 rounded-full bg-[#EADCE7]/20 blur-lg"></div>
          <div className="absolute right-8 h-16 w-28 rounded-full bg-[#D6B5CB]/25 blur-md"></div>
        </div>

        {/* Cloud 4 - Right */}
        <div className="absolute bottom-0 right-12 flex items-end">
          <div className="h-20 w-40 rounded-full bg-[#D6B5CB]/25 blur-lg"></div>
          <div className="absolute right-12 h-24 w-36 rounded-full bg-[#D6B5CB]/30 blur-xl"></div>
        </div>
      </div>

      {/* Desktop Icons */}
      <div className="relative z-10 grid grid-cols-6 gap-8 p-8 sm:grid-cols-8 md:grid-cols-10">
        {desktopIcons.map((icon) => (
          <DesktopIcon
            key={icon.id}
            id={icon.id}
            name={icon.name}
            IconComponent={icon.IconComponent}
            onClick={() => handleIconClick(icon)}
          />
        ))}
      </div>

      {/* Start Menu */}
      <StartMenu
        isOpen={startMenuOpen}
        username={user?.username || 'User'}
        apps={desktopIcons}
        onClose={() => setStartMenuOpen(false)}
        onAppClick={handleAppClick}
        onLogout={handleLogout}
      />

      {/* Taskbar */}
      <Taskbar
        activeWindow={activeWindow}
        minimizedWindows={minimizedWindows}
        username={user?.username || 'User'}
        time={time}
        onStartClick={toggleStartMenu}
        onWindowRestore={handleWindowRestore}
      />

      {/* Window Modal */}
      <WindowModal
        isOpen={!!activeWindow && activeWindow !== 'files' && activeWindow !== 'terminal' && activeWindow !== 'vault'}
        type={activeWindow as 'vault' | 'terminal'}
        onClose={() => setActiveWindow(null)}
      />

      {/* Password Vault */}
      <PasswordVault
        isOpen={activeWindow === 'vault' && !minimizedWindows.includes('vault')}
        isMaximized={maximizedWindows.includes('vault')}
        onClose={() => handleWindowClose('vault')}
        onMinimize={() => handleMinimize('vault')}
        onMaximize={() => handleMaximize('vault')}
      />

      {/* File Manager */}
      <FileManager
        isOpen={activeWindow === 'files' && !minimizedWindows.includes('files')}
        isMaximized={maximizedWindows.includes('files')}
        onClose={() => handleWindowClose('files')}
        onMinimize={() => handleMinimize('files')}
        onMaximize={() => handleMaximize('files')}
      />

      {/* Terminal */}
      <Terminal
        isOpen={activeWindow === 'terminal' && !minimizedWindows.includes('terminal')}
        isMaximized={maximizedWindows.includes('terminal')}
        onClose={() => handleWindowClose('terminal')}
        onMinimize={() => handleMinimize('terminal')}
        onMaximize={() => handleMaximize('terminal')}
      />

      {/* CSS for animations */}
      <style>{`
        @keyframes float {
          0%, 100% { transform: translateY(0px); }
          50% { transform: translateY(-20px); }
        }
        @keyframes slide-up {
          from {
            opacity: 0;
            transform: translateY(20px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }
        .animate-slide-up {
          animation: slide-up 0.2s ease-out;
        }
      `}</style>
    </div>
  )
}

export default Desktop
