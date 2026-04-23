import { Code2, Sparkles, ChevronDown } from 'lucide-react'
import { WhatsAppButton } from '../ui/Button'
import { Badge } from '../ui/Badge'
import { PERSONAL } from '../lib/constants'
import { AlternatingBackground } from './AlternatingBackground'

export function Hero() {
  const techBadges = [
    { label: 'React', icon: Code2 },
    { label: 'JavaScript', icon: Sparkles },
    { label: 'TypeScript', icon: Code2 },
    { label: 'Tailwind CSS', icon: Sparkles },
    { label: 'Vite', icon: Sparkles },
  ]

  return (
    <section className="relative min-h-screen flex items-center justify-center pt-24 pb-12 px-6 overflow-hidden">
      <AlternatingBackground />
      
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[600px] bg-emerald-500/10 blur-[150px] rounded-[100%] pointer-events-none z-0" />

      <div className="max-w-4xl mx-auto text-center relative z-10 flex flex-col items-center">
        <div className="mb-10 opacity-0 animate-fade-in-up">
          <span className="inline-flex items-center gap-2 px-4 py-2 bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 text-sm font-mono rounded-full shadow-[0_0_15px_rgba(16,185,129,0.05)] backdrop-blur-md">
            <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
            Disponível para novos projetos
          </span>
        </div>

        <h1 className="text-4xl md:text-6xl lg:text-7xl font-heading font-extrabold text-white mb-6 leading-[1.1] opacity-0 animate-fade-in-up stagger-1 tracking-tight">
          Desenvolvedor Frontend que{' '}
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-emerald-400 to-cyan-400 drop-shadow-[0_0_20px_rgba(52,211,153,0.3)]">
            transforma ideias
          </span>{' '}
          em experiências
        </h1>

        <p className="text-lg md:text-xl text-slate-400 mb-12 max-w-2xl mx-auto opacity-0 animate-fade-in-up stagger-2 leading-relaxed">
          {PERSONAL.subtitle}
        </p>

        <div className="flex flex-wrap justify-center gap-3 mb-14 opacity-0 animate-fade-in-up stagger-3">
          {techBadges.map((badge, i) => (
             <Badge key={i} icon={badge.icon}>
               {badge.label}
             </Badge>
          ))}
        </div>

        <div className="flex flex-col sm:flex-row items-center justify-center gap-4 opacity-0 animate-fade-in-up stagger-4">
          <WhatsAppButton size="lg" className="shadow-[0_0_20px_rgba(16,185,129,0.2)] hover:shadow-[0_0_30px_rgba(16,185,129,0.4)] transition-all">
            Vamos Conversar no WhatsApp
          </WhatsAppButton>
        </div>

        <div className="mt-24 opacity-0 animate-fade-in-up stagger-5">
          <a href="#about" aria-label="Role para baixo" className="flex flex-col items-center gap-3 text-slate-500 hover:text-emerald-400 transition-colors group">
            <span className="text-xs font-mono tracking-[0.2em] uppercase">Descubra</span>
            <ChevronDown className="w-6 h-6 animate-bounce" />
          </a>
        </div>
      </div>
    </section>
  )
}
