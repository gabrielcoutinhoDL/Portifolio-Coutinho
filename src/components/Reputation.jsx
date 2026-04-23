import { Clock } from 'lucide-react'
import { Section } from '../ui/Section'
import { Card } from '../ui/Card'
import { GithubIcon, LinkedinIcon } from './BrandIcons'
import { PERSONAL } from '../lib/constants'

export function Reputation() {
  return (
    <Section id="reputation" className="relative py-24 bg-[#050505]">
      <div className="absolute top-0 right-1/4 w-[500px] h-[500px] bg-emerald-500/5 blur-[150px] rounded-full pointer-events-none" />

      <div className="relative z-10 text-center mb-16 animate-fade-in-up">
        <h2 className="text-3xl md:text-5xl font-heading font-extrabold text-white mb-4 tracking-tight">
          Reputação &{' '}
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-emerald-400 to-cyan-400 drop-shadow-[0_0_15px_rgba(52,211,153,0.2)]">
            Conexões
          </span>
        </h2>
        <p className="text-slate-400 text-lg md:text-xl max-w-2xl mx-auto leading-relaxed">
          Onde me encontrar, acompanhar meus códigos e o status da minha agenda.
        </p>
      </div>

      <div className="relative z-10 grid md:grid-cols-3 gap-6 max-w-4xl mx-auto">
        <Card className="group text-center p-8 bg-slate-900/40 border-white/5 backdrop-blur-sm hover:bg-slate-800/60 hover:border-emerald-500/30 transition-all duration-500 hover:-translate-y-2 hover:shadow-[0_15px_30px_rgba(16,185,129,0.1)]">
          <div className="w-16 h-16 mx-auto mb-6 flex items-center justify-center rounded-2xl bg-emerald-500/10 border border-emerald-500/20 group-hover:bg-emerald-500/20 group-hover:scale-110 group-hover:shadow-[0_0_20px_rgba(16,185,129,0.2)] transition-all duration-500">
            <LinkedinIcon className="w-8 h-8 text-emerald-400" />
          </div>
          <h3 className="text-xl font-heading font-bold text-white mb-2 group-hover:text-emerald-400 transition-colors">
            LinkedIn
          </h3>
          <p className="text-slate-400 text-sm mb-6">
            Conecte-se profissionalmente
          </p>
          <a
            href={PERSONAL.social.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 text-sm font-bold text-slate-300 group-hover:text-emerald-400 transition-colors"
          >
            VER PERFIL →
          </a>
        </Card>

        <Card className="group text-center p-8 bg-slate-900/40 border-white/5 backdrop-blur-sm hover:bg-slate-800/60 hover:border-cyan-500/30 transition-all duration-500 hover:-translate-y-2 hover:shadow-[0_15px_30px_rgba(34,211,238,0.1)]">
          <div className="w-16 h-16 mx-auto mb-6 flex items-center justify-center rounded-2xl bg-cyan-500/10 border border-cyan-500/20 group-hover:bg-cyan-500/20 group-hover:scale-110 group-hover:shadow-[0_0_20px_rgba(34,211,238,0.2)] transition-all duration-500">
            <GithubIcon className="w-8 h-8 text-cyan-400" />
          </div>
          <h3 className="text-xl font-heading font-bold text-white mb-2 group-hover:text-cyan-400 transition-colors">
            GitHub
          </h3>
          <p className="text-slate-400 text-sm mb-6">
            Explore meus códigos open source
          </p>
          <a
            href={`https://github.com/${PERSONAL.social.github}`}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 text-sm font-bold text-slate-300 group-hover:text-cyan-400 transition-colors"
          >
            VER PERFIL →
          </a>
        </Card>

        <Card className="group text-center p-8 bg-slate-900/40 border-white/5 backdrop-blur-sm hover:bg-slate-800/60 hover:border-emerald-500/30 transition-all duration-500 hover:-translate-y-2 hover:shadow-[0_15px_30px_rgba(16,185,129,0.1)]">
          <div className="w-16 h-16 mx-auto mb-6 flex items-center justify-center rounded-2xl bg-emerald-500/10 border border-emerald-500/20 group-hover:bg-emerald-500/20 group-hover:scale-110 group-hover:shadow-[0_0_20px_rgba(16,185,129,0.2)] transition-all duration-500">
            <Clock className="w-8 h-8 text-emerald-400" />
          </div>
          <h3 className="text-xl font-heading font-bold text-white mb-2 group-hover:text-emerald-400 transition-colors">
            Disponibilidade
          </h3>
          <p className="text-slate-400 text-sm mb-6">
            Sempre pronto para o próximo desafio
          </p>
          <span className="inline-flex items-center gap-2 px-4 py-2 bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 text-sm font-mono rounded-full shadow-[0_0_15px_rgba(16,185,129,0.1)]">
            <span className="w-2 h-2 bg-emerald-400 rounded-full animate-pulse shadow-[0_0_8px_rgba(52,211,153,0.8)]" />
            Online agora
          </span>
        </Card>
      </div>
    </Section>
  )
}
