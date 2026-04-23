import { useRef } from 'react'
import { cn } from '../lib/utils'

export const GlowCard = ({ children, className }) => {
  const cardRef = useRef(null)

  const handlePointerMove = (e) => {
    if (!cardRef.current) return

    const rect = cardRef.current.getBoundingClientRect()
    const x = e.clientX - rect.left
    const y = e.clientY - rect.top

    cardRef.current.style.setProperty('--x', `${x}px`)
    cardRef.current.style.setProperty('--y', `${y}px`)
  }

  return (
    <div
      ref={cardRef}
      onPointerMove={handlePointerMove}
      className={cn("glow-card group p-6", className)}
    >
      <div className="relative z-10">
        {children}
      </div>
    </div>
  )
}
