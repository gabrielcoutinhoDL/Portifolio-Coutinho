import { MessageCircle } from 'lucide-react'
import { WHATSAPP_LINK, PERSONAL } from '../lib/constants'

export function Button({
  children,
  variant = 'primary',
  size = 'md',
  href,
  onClick,
  className = ''
}) {
  const baseStyles = 'inline-flex items-center justify-center gap-2 font-medium transition-all duration-200 cursor-pointer rounded-sm'

  const variants = {
    primary: 'bg-accent text-bg-primary hover:bg-accent-hover hover:scale-105 active:scale-95',
    secondary: 'border-2 border-accent text-accent hover:bg-accent hover:text-bg-primary hover:scale-105 active:scale-95',
    ghost: 'text-text-secondary hover:text-accent hover:scale-105'
  }

  const sizes = {
    sm: 'px-4 py-2 text-sm',
    md: 'px-6 py-3 text-base',
    lg: 'px-8 py-4 text-lg'
  }

  const classes = `${baseStyles} ${variants[variant]} ${sizes[size]} ${className}`

  if (href) {
    return (
      <a href={href} target="_blank" rel="noopener noreferrer" className={classes}>
        {children}
      </a>
    )
  }

  return (
    <button onClick={onClick} className={classes}>
      {children}
    </button>
  )
}

export function WhatsAppButton({ message, children, variant = 'primary', size = 'md' }) {
  const link = WHATSAPP_LINK(message || PERSONAL.whatsapp.ctaMessages.hero)

  return (
    <Button href={link} variant={variant} size={size}>
      <MessageCircle className="w-5 h-5" />
      {children}
    </Button>
  )
}
