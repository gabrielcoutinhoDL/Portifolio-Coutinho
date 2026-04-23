import { MessageCircle } from 'lucide-react'
import { GithubIcon, LinkedinIcon, WhatsAppIcon } from '../components/BrandIcons'

export function SocialButton({ network, href, label }) {
  const icons = {
    github: GithubIcon,
    linkedin: LinkedinIcon,
    whatsapp: WhatsAppIcon
  }

  const Icon = icons[network]

  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={label}
      className="w-12 h-12 flex items-center justify-center border border-border rounded-sm text-text-secondary hover:border-accent hover:text-accent hover:scale-110 transition-all duration-200"
    >
      <Icon className="w-5 h-5" />
    </a>
  )
}
