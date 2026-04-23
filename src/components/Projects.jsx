import { ExternalLink } from 'lucide-react'
import { Section } from '../ui/Section'
import { GlowCard } from './GlowCard'
import { Badge } from '../ui/Badge'
import { GithubIcon } from './BrandIcons'
import { PROJECTS } from '../lib/constants'

export function Projects() {
  return (
    <Section id="projects" className="relative py-24 bg-neutral-950">
      <div className="relative z-10 max-w-6xl mx-auto px-6">
        <div className="text-center mb-20 animate-fade-in-up">
          <h2 className="text-3xl md:text-5xl font-heading font-extrabold text-white mb-6 tracking-tight">
            Projetos em{' '}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-emerald-400 to-cyan-400 drop-shadow-[0_0_15px_rgba(52,211,153,0.2)]">
              Destaque
            </span>
          </h2>
          <p className="text-slate-400 text-lg md:text-xl max-w-2xl mx-auto leading-relaxed">
            Uma seleção de trabalhos reais que demonstram minha arquitetura de código, foco no usuário e atenção aos detalhes.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {PROJECTS.map((project, index) => (
            <GlowCard 
              key={project.id} 
              className={`min-h-[320px] flex flex-col justify-between transition-transform duration-500 hover:-translate-y-2 stagger-${(index % 5) + 1} animate-fade-in-up opacity-0 [animation-fill-mode:forwards]`}
            >
              <div>
                <h3 className="text-2xl font-heading font-bold text-white mb-4 group-hover:text-emerald-400 transition-colors duration-300">
                  {project.name}
                </h3>

                <p className="text-slate-400 mb-6 leading-relaxed">
                  {project.description}
                </p>

                <div className="flex flex-wrap gap-2 mb-8">
                  {project.tech.map((tech, idx) => (
                    <Badge 
                      key={idx} 
                      className="bg-slate-900/80 border-slate-700 text-slate-300 group-hover:border-emerald-500/40 transition-colors"
                    >
                      {tech}
                    </Badge>
                  ))}
                </div>
              </div>

              <div className="flex items-center gap-6 mt-auto pt-6 border-t border-white/10">
                <a
                  href={project.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 text-sm font-bold text-slate-400 hover:text-emerald-400 transition-colors"
                >
                  <GithubIcon className="w-5 h-5" />
                  CÓDIGO
                </a>

                {project.demo && (
                  <a
                    href={project.demo}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 text-sm font-bold text-slate-400 hover:text-emerald-400 transition-colors"
                  >
                    <ExternalLink className="w-5 h-5" />
                    LIVE DEMO
                  </a>
                )}
              </div>
            </GlowCard>
          ))}
        </div>
      </div>
    </Section>
  )
}
