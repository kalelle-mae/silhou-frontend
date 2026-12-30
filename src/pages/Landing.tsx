import { useNavigate } from 'react-router-dom'

const Landing = () => {
  const navigate = useNavigate()

  const handleStart = () => {
    navigate('/login')
  }

  return (
    <div 
      className="relative h-screen cursor-pointer overflow-hidden"
      onClick={handleStart}
    >
      {/* Full Screen GIF */}
      <img 
        src="/homepage.gif" 
        alt="Silhou" 
        className="absolute inset-0 h-full w-full object-cover"
      />

      {/* Overlay for better text visibility */}
      <div className="absolute inset-0 bg-black/20"></div>

      {/* Tap to Start Indicator */}
      <div className="absolute bottom-12 left-1/2 z-10 -translate-x-1/2 animate-pulse">
        <span className="text-lg font-medium uppercase tracking-wider text-white drop-shadow-lg">
          Tap Anywhere to Start
        </span>
      </div>
    </div>
  )
}

export default Landing
