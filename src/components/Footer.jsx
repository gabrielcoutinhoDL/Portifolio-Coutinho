import { SocialButton } from '../ui/SocialButton'
import { GithubIcon, LinkedinIcon, WhatsAppIcon } from './BrandIcons'
import { PERSONAL } from '../lib/constants'

export function Footer() {
  const currentYear = new Date().getFullYear()

  return (
    <footer className="py-12 px-6 bg-bg-secondary border-t border-border">
      <div className="max-w-6xl mx-auto">
        <div className="flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="flex items-center gap-6">
            <SocialButton
              network="github"
              href={`https://github.com/${PERSONAL.social.github}`}
              label="GitHub"
            />
            <SocialButton
              network="linkedin"
              href={PERSONAL.social.linkedin}
              label="LinkedIn"
            />
            <SocialButton
              network="whatsapp"
              href={`https://wa.me/${PERSONAL.whatsapp.number}`}
              label="WhatsApp"
            />
          </div>

          <p className="text-text-secondary text-sm">
            © {currentYear} {PERSONAL.name}. Todos os direitos reservados.
          </p>
        </div>

        <div className="mt-8 pt-8 border-t border-border text-center">
          <p className="text-text-secondary text-sm">
            Construído com{' '}
            <span className="text-accent">React</span> +{' '}
            <span className="text-accent">Vite</span> +{' '}
            <span className="text-accent">Tailwind CSS</span>
          </p>
        </div>
      </div>
    </footer>
  )
}
