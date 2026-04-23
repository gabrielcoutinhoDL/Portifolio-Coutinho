export function Card({ children, className = '', hoverable = true }) {
  const baseStyles = 'bg-bg-card border border-border p-6 transition-all duration-300'

  const hoverStyles = hoverable
    ? 'hover:border-accent hover:-translate-y-1 hover:shadow-lg hover:shadow-accent/5'
    : ''

  return (
    <div className={`${baseStyles} ${hoverStyles} ${className}`}>
      {children}
    </div>
  )
}
