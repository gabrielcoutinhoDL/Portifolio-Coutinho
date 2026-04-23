import { WhatsAppButton } from '../ui/Button'

export function FinalCTA() {
  return (
    <section className="relative py-32 px-6 bg-[#020202] overflow-hidden">
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_bottom,_var(--tw-gradient-stops))] from-emerald-900/30 via-transparent to-transparent" />
      <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-full max-w-4xl h-[400px] opacity-20 bg-emerald-500 blur-[200px] pointer-events-none" />

      <div className="relative z-10 max-w-4xl mx-auto text-center flex flex-col items-center">
        
        <div className="mb-8 opacity-0 animate-fade-in-up">
          <span className="inline-flex items-center gap-2 px-4 py-2 bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 text-sm font-mono rounded-full shadow-[0_0_15px_rgba(16,185,129,0.05)] backdrop-blur-md">
            <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse shadow-[0_0_8px_rgba(52,211,153,0.8)]" />
            Respondendo em até 1 hora
          </span>
        </div>

        <h2 className="text-4xl md:text-6xl lg:text-7xl font-heading font-extrabold text-white mb-8 leading-[1.1] opacity-0 animate-fade-in-up stagger-1 tracking-tight">
          Pronto para transformar sua ideia{' '}
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-emerald-400 to-cyan-400 drop-shadow-[0_0_20px_rgba(52,211,153,0.3)]">
            em realidade?
          </span>
        </h2>

        <p className="text-xl text-slate-400 mb-12 max-w-2xl mx-auto opacity-0 animate-fade-in-up stagger-2 leading-relaxed">
          Vamos conversar sobre o seu projeto. A primeira conversa é gratuita, sem compromisso e focada em entender as suas necessidades reais.
        </p>

        <div className="opacity-0 animate-fade-in-up stagger-3">
          <WhatsAppButton size="lg" className="px-10 py-5 text-lg shadow-[0_0_30px_rgba(16,185,129,0.3)] hover:shadow-[0_0_50px_rgba(16,185,129,0.5)] transition-all scale-105 hover:scale-110">
            Iniciar Conversa no WhatsApp
          </WhatsAppButton>
        </div>
      </div>
    </section>
  )
}
