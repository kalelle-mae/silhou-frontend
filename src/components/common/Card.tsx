import type { ReactNode, CSSProperties } from 'react'

interface CardProps {
  children: ReactNode
  className?: string
  style?: CSSProperties
}

const Card = ({ children, className = '', style }: CardProps) => {
  return (
    <div 
      className={`rounded-2xl border border-[#2e2e4e] bg-[#1a1a2e] p-8 shadow-[0_0_40px_rgba(160,100,255,0.1)] ${className}`.trim()} 
      style={style}
    >
      {children}
    </div>
  )
}

export default Card
