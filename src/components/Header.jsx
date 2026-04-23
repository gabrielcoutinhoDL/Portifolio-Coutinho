import { Menu, X } from 'lucide-react'
import { useState, useEffect } from 'react'
import { WhatsAppButton } from '../ui/Button'
import { PERSONAL } from '../lib/constants'

export function Header() {
  const [isOpen, setIsOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20)
    }
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  const navLinks = [
    { href: '#about', label: 'Sobre' },
    { href: '#services', label: 'Serviços' },
    { href: '#projects', label: 'Projetos' },
    { href: '#stack', label: 'Stack' },
  ]

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${scrolled
        ? 'bg-[#020202]/80 backdrop-blur-md border-b border-white/10 py-3 shadow-lg'
        : 'bg-transparent py-5'
        }`}
    >
      <nav className="max-w-6xl mx-auto px-6 flex items-center justify-between">
        <a
          href="#"
          className="relative group flex items-center gap-4 transition-transform hover:scale-105"
        >
          <span className="text-xl md:text-2xl font-heading font-bold text-white group-hover:text-emerald-400 transition-colors tracking-tight">
            Gabriel<span className="text-emerald-400">.</span>
          </span>
        </a>

        <ul className="hidden md:flex items-center gap-8 bg-white/5 px-8 py-2 rounded-full border border-white/10 backdrop-blur-sm">
          {navLinks.map(link => (
            <li key={link.href}>
              <a
                href={link.href}
                className="text-sm font-medium text-slate-300 hover:text-emerald-400 transition-colors"
              >
                {link.label}
              </a>
            </li>
          ))}
        </ul>

        <div className="hidden md:block">
          <WhatsAppButton size="sm" className="shadow-[0_0_15px_rgba(16,185,129,0.2)]">
            Fale Comigo
          </WhatsAppButton>
        </div>

        <button
          className="md:hidden text-white p-2 hover:text-emerald-400 transition-colors"
          onClick={() => setIsOpen(!isOpen)}
          aria-label="Toggle menu"
        >
          {isOpen ? <X className="w-7 h-7" /> : <Menu className="w-7 h-7" />}
        </button>
      </nav>

      {isOpen && (
        <div className="md:hidden absolute top-full left-0 w-full bg-[#050505]/95 backdrop-blur-xl border-b border-white/10 shadow-2xl">
          <ul className="flex flex-col p-6 gap-2">
            {navLinks.map(link => (
              <li key={link.href}>
                <a
                  href={link.href}
                  onClick={() => setIsOpen(false)}
                  className="block text-slate-300 hover:text-emerald-400 transition-colors font-medium py-4 text-lg border-b border-white/5"
                >
                  {link.label}
                </a>
              </li>
            ))}
            <li className="pt-6">
              <WhatsAppButton size="sm" className="w-full justify-center">
                Fale Comigo
              </WhatsAppButton>
            </li>
          </ul>
        </div>
      )}
    </header>
  )
}
