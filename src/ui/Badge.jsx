export function Badge({ children, icon: Icon, className = '' }) {
  return (
    <span className={`
      inline-flex items-center gap-1.5 px-3 py-1.5
      bg-bg-card border border-border
      text-text-secondary text-sm font-mono
      ${className}
    `}>
      {Icon && <Icon className="w-4 h-4" />}
      {children}
    </span>
  )
}
