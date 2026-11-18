interface DesktopIconProps {
  id: string
  name: string
  IconComponent: React.FC<{ className?: string }>
  onClick: () => void
}

export const DesktopIcon = ({ name, IconComponent, onClick }: DesktopIconProps) => {
  return (
    <button
      onClick={onClick}
      className="group flex flex-col items-center gap-3 transition-all duration-200 hover:-translate-y-1"
    >
      <div className="flex h-16 w-16 items-center justify-center text-[#EADCE7] drop-shadow-[0_2px_8px_rgba(0,0,0,0.5)] transition-all duration-200 group-hover:drop-shadow-[0_4px_12px_rgba(246,146,200,0.6)]">
        <IconComponent className="h-full w-full" />
      </div>
      <span className="rounded-md bg-gradient-to-br from-[#3D2537]/90 to-[#613053]/90 px-3 py-1.5 text-xs font-medium text-[#EADCE7] shadow-lg backdrop-blur-sm">
        {name}
      </span>
    </button>
  )
}
