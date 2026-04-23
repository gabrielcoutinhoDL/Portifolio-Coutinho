import { Section } from '../ui/Section'
import { Card } from '../ui/Card'
import { PERSONAL } from '../lib/constants'

export function About() {
  return (
    <Section id="about" className="relative py-24">
      <div className="relative overflow-hidden rounded-3xl border border-white/5 bg-slate-900/50 backdrop-blur-sm">
        
        <div className="absolute top-0 right-0 w-96 h-96 bg-emerald-500/10 blur-[100px] rounded-full pointer-events-none" />
        <div className="absolute bottom-0 left-0 w-96 h-96 bg-cyan-500/10 blur-[100px] rounded-full pointer-events-none" />

        <div className="relative z-10 grid lg:grid-cols-2 gap-12 items-center p-8 md:p-12 lg:p-16">
          <div>
            <h2 className="text-3xl md:text-5xl font-heading font-extrabold text-white mb-8 tracking-tight">
              Prazer, sou{' '}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-emerald-400 to-cyan-400 drop-shadow-[0_0_15px_rgba(52,211,153,0.2)]">
                {PERSONAL.name}
              </span>
            </h2>
            <div className="space-y-6 text-slate-400 text-lg leading-relaxed">
              <p>
                {PERSONAL.about}
              </p>
              <p>
                Minha missão é entregar interfaces que não apenas{' '}
                <span className="text-emerald-400 font-medium">funcionam</span>, mas
                que os usuários <span className="text-emerald-400 font-medium">amam usar</span>.
                Combinando código limpo com design <em>thoughtful</em>, transformo requisitos
                complexos em soluções elegantes.
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
            {PERSONAL.stats.map((stat, index) => (
              <Card 
                key={index} 
                className="group text-center p-8 border-white/10 bg-white/5 hover:bg-white/10 transition-all hover:-translate-y-1 hover:shadow-[0_10px_30px_rgba(16,185,129,0.1)]"
              >
                <div className="text-4xl md:text-5xl font-heading font-bold text-transparent bg-clip-text bg-gradient-to-br from-emerald-400 to-cyan-400 mb-3 group-hover:scale-110 transition-transform">
                  {stat.number}
                </div>
                <div className="text-slate-400 text-sm font-medium tracking-wide uppercase">
                  {stat.label}
                </div>
              </Card>
            ))}
          </div>
        </div>
      </div>
    </Section>
  )
}
