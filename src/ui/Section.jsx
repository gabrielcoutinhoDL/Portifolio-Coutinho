export function Section({ id, children, variant = 'primary', className = '' }) {
  const variants = {
    primary: 'bg-bg-primary',
    secondary: 'bg-bg-secondary'
  }

  return (
    <section
      id={id}
      className={`${variants[variant]} py-24 md:py-32 ${className}`}
    >
      <div className="max-w-6xl mx-auto px-6">
        {children}
      </div>
    </section>
  )
}
