import React from "react";
import { cn } from "../lib/utils";
import { Section } from "../ui/Section";
import { Card } from "../ui/Card";
import { SERVICES, WHATSAPP_LINK } from "../lib/constants";
import { Code2, Smartphone, Zap, ArrowRight } from "lucide-react";

const iconMap = { Code2, Smartphone, Zap };

export function Services() {
  return (
    <Section id="services" className="relative py-24 bg-[#050505]">
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#4f4f4f15_1px,transparent_1px),linear-gradient(to_bottom,#4f4f4f15_1px,transparent_1px)] bg-[size:24px_24px] [mask-image:radial-gradient(ellipse_80%_50%_at_50%_0%,#000_70%,transparent_100%)]" />
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[800px] h-[400px] opacity-15 bg-emerald-500 blur-[150px] pointer-events-none" />

      <div className="relative z-10 max-w-6xl mx-auto px-6">
        <div className="text-center mb-20 animate-fade-in-up">
          <h2 className="text-3xl md:text-5xl font-heading font-extrabold text-white mb-6 tracking-tight">
            Como posso{' '}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-emerald-400 to-cyan-400 drop-shadow-[0_0_15px_rgba(52,211,153,0.2)]">
              ajudar?
            </span>
          </h2>
          <p className="text-slate-400 text-lg md:text-xl max-w-2xl mx-auto leading-relaxed">
            Serviços focados em entregar performance, design escalável e resultados tangíveis para o seu negócio.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {SERVICES.map((service, index) => {
            const Icon = iconMap[service.icon];
            const link = WHATSAPP_LINK(service.ctaMessage);
            
            return (
              <Card 
                key={service.id} 
                className={cn(
                  "relative group overflow-hidden p-8 bg-slate-900/40 border-white/5 backdrop-blur-sm",
                  "hover:bg-slate-800/60 hover:border-emerald-500/30 transition-all duration-500",
                  "hover:-translate-y-2 hover:shadow-[0_20px_40px_rgba(16,185,129,0.1)]"
                )}
              >
                <div className="absolute top-0 left-0 w-full h-[2px] bg-gradient-to-r from-transparent via-emerald-500 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                
                <div className="w-14 h-14 rounded-2xl bg-emerald-500/10 border border-emerald-500/20 flex items-center justify-center mb-6 group-hover:scale-110 transition-all duration-500 group-hover:bg-emerald-500/20 group-hover:shadow-[0_0_20px_rgba(16,185,129,0.2)]">
                  <Icon className="w-7 h-7 text-emerald-400" />
                </div>
                
                <h3 className="text-2xl font-heading font-bold text-white mb-4 group-hover:text-emerald-400 transition-colors duration-300">
                  {service.title}
                </h3>
                
                <p className="text-slate-400 mb-8 leading-relaxed min-h-[80px]">
                  {service.description}
                </p>
                
                <a 
                  href={link} 
                  target="_blank" 
                  rel="noopener noreferrer" 
                  className="inline-flex items-center gap-2 text-sm font-bold text-slate-300 group-hover:text-emerald-400 transition-colors duration-300"
                >
                  SAIBA MAIS 
                  <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform duration-300" />
                </a>
              </Card>
            );
          })}
        </div>
      </div>
    </Section>
  );
}
