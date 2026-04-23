import {
  Atom, FileCode, FileCode2, Paintbrush, Zap,
  GitBranch, Server, Hexagon, PenTool, Palette, Code, Network
} from 'lucide-react'
import { Section } from '../ui/Section'
import { STACK } from '../lib/constants'

const iconMap = {
  Atom, FileCode, FileCode2, Paintbrush, Zap,
  GitBranch, Server, Hexagon, PenTool, Palette, Code, Network
}

export function Stack() {
  return (
    <Section id="stack" className="relative py-24 bg-[#030303]">
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[400px] opacity-10 bg-cyan-500 blur-[150px] pointer-events-none" />

      <div className="relative z-10 max-w-5xl mx-auto px-6">
        <div className="text-center mb-20 animate-fade-in-up">
          <h2 className="text-3xl md:text-5xl font-heading font-extrabold text-white mb-6 tracking-tight">
            Minha{' '}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-emerald-400 drop-shadow-[0_0_15px_rgba(34,211,238,0.2)]">
              Stack
            </span>
          </h2>
          <p className="text-slate-400 text-lg md:text-xl max-w-2xl mx-auto leading-relaxed">
            As tecnologias modernas e ferramentas que domino para construir aplicações fluidas e performáticas.
          </p>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-4 md:gap-6">
          {STACK.map((tech, index) => {
            const Icon = iconMap[tech.icon]

            return (
              <div
                key={index}
                className={`group relative overflow-hidden flex flex-col items-center justify-center gap-4 p-6 bg-slate-900/30 border border-white/5 rounded-2xl backdrop-blur-sm transition-all duration-300 hover:-translate-y-2 hover:bg-slate-800/60 hover:border-cyan-500/30 hover:shadow-[0_15px_30px_rgba(34,211,238,0.1)] stagger-${(index % 5) + 1} animate-fade-in-up opacity-0 [animation-fill-mode:forwards]`}
              >
                <div className="absolute top-0 left-0 w-full h-[1px] bg-gradient-to-r from-transparent via-cyan-400 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />

                <div className="relative">
                  <div className="absolute inset-0 bg-cyan-400/20 blur-xl rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                  <Icon className="relative z-10 w-10 h-10 text-slate-500 group-hover:text-cyan-400 group-hover:scale-110 transition-all duration-300" />
                </div>
                
                <span className="text-sm font-medium text-slate-400 group-hover:text-white transition-colors duration-300 text-center">
                  {tech.name}
                </span>
              </div>
            )
          })}
        </div>
      </div>
    </Section>
  )
}
