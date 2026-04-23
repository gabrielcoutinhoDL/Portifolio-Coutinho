import { cn } from '../lib/utils'

export const Meteors = ({ number = 20, className }) => {
  const meteors = new Array(number).fill(true)

  return (
    <div className="pointer-events-none absolute inset-0 overflow-hidden">
      {meteors.map((_, idx) => {
        const top = `${Math.floor(Math.random() * 100)}%`
        const left = `${Math.floor(Math.random() * 100)}%`
        const animationDelay = `${Math.random() * (0.8 - 0.2) + 0.2}s`
        const animationDuration = `${Math.floor(Math.random() * (10 - 2) + 2)}s`

        return (
          <span
            key={'meteor' + idx}
            className={cn(
              'animate-meteor-effect absolute h-0.5 w-0.5 rounded-[9999px] bg-emerald-500/60 shadow-[0_0_0_1px_rgba(16,185,129,0.3)] rotate-[215deg]',
              'before:content-[""] before:absolute before:top-1/2 before:-translate-y-1/2 before:w-[50px] before:h-[1px] before:bg-gradient-to-r before:from-emerald-500/80 before:to-transparent',
              className
            )}
            style={{
              top,
              left,
              animationDelay,
              animationDuration,
            }}
          />
        )
      })}
    </div>
  )
}
