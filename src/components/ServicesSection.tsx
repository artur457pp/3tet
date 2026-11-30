import React from 'react';
import { ArrowUpRight, Settings2 } from 'lucide-react';
import { motion } from 'motion/react';
import type { ServiceItem } from '../types';
import { ServiceIcon } from './BarberIcons';

interface ServicesSectionProps {
  services: ServiceItem[];
  onSelectService: (serviceId: string) => void;
  onOpenAdmin: () => void;
}

export const formatPriceBRL = (value: number): string => {
  return value.toLocaleString('pt-BR', {
    style: 'currency',
    currency: 'BRL',
  });
};

export const ServicesSection: React.FC<ServicesSectionProps> = ({
  services,
  onSelectService,
  onOpenAdmin,
}) => {
  const handleBookClick = (serviceId: string) => {
    onSelectService(serviceId);
    const el = document.getElementById('agendamento');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <section
      id="servicos"
      className="relative bg-[#0B0B0B] border-y border-white/10 py-24 md:py-32"
    >
      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12 md:mb-16">
          <div>
            <p className="text-xs font-medium tracking-[0.2em] uppercase text-zinc-400">
              Menu de Serviços
            </p>
            <h2 className="mt-3 font-display text-3xl sm:text-4xl md:text-5xl font-bold uppercase tracking-tight text-white [text-wrap:balance]">
              NOSSOS SERVIÇOS
            </h2>
          </div>

          <div className="flex flex-wrap items-center gap-4">
            <p className="text-sm text-zinc-400 max-w-md">
              Escolha o procedimento ideal e siga direto para o agendamento pelo WhatsApp.
            </p>
            <button
              type="button"
              onClick={onOpenAdmin}
              className="inline-flex items-center gap-2 px-3.5 py-2 text-xs font-medium text-zinc-300 hover:text-white border border-white/15 hover:border-white/40 bg-[#121212] transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
            >
              <Settings2 className="w-3.5 h-3.5" />
              <span>Editar preços</span>
            </button>
          </div>
        </div>

        {/* Service Cards Grid: 5 services laid out cleanly */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {services.map((service, index) => {
            const isFeaturedCombo = service.id === 'corte-barba';
            return (
              <motion.article
                key={service.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{
                  duration: 0.45,
                  delay: index * 0.06,
                  ease: [0.16, 1, 0.3, 1],
                }}
                whileHover={{ y: -4 }}
                className={`group relative flex flex-col justify-between p-7 sm:p-8 border transition-colors duration-200 ${
                  isFeaturedCombo
                    ? 'bg-[#141414] border-white/30 hover:border-white'
                    : 'bg-[#101010] border-white/10 hover:border-white/35'
                }`}
              >
                <div>
                  {/* Top row: editorial number + minimalist white icon */}
                  <div className="flex items-center justify-between mb-6">
                    <span className="font-mono text-xs text-zinc-500 tabular-nums">
                      {service.code}.
                    </span>
                    <div className="w-10 h-10 flex items-center justify-center border border-white/15 text-white group-hover:bg-white group-hover:text-black transition-colors duration-200">
                      <ServiceIcon type={service.icon} className="w-5 h-5" />
                    </div>
                  </div>

                  <h3 className="font-display text-2xl font-bold uppercase tracking-wide text-white">
                    {service.name}
                  </h3>

                  <p className="mt-3 text-sm text-zinc-400 leading-relaxed">
                    {service.description}
                  </p>
                </div>

                {/* Bottom row: price + duration + action */}
                <div className="mt-8 pt-6 border-t border-white/10 flex items-end justify-between gap-4">
                  <div>
                    <div className="text-xs text-zinc-500 mb-1">
                      Duração média · {service.duration}
                    </div>
                    <div className="font-display text-3xl font-bold text-white tabular-nums tracking-tight">
                      {formatPriceBRL(service.price)}
                    </div>
                  </div>

                  <button
                    type="button"
                    onClick={() => handleBookClick(service.id)}
                    className="inline-flex items-center gap-1.5 px-4 py-2.5 text-xs font-semibold tracking-wider uppercase bg-white text-black hover:bg-zinc-200 transition-colors btn-shine btn-shine-dark whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
                  >
                    <span>Agendar</span>
                    <ArrowUpRight className="w-3.5 h-3.5" />
                  </button>
                </div>
              </motion.article>
            );
          })}

          {/* 6th Grid Card: Direct Custom Consultation Callout */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.45, delay: 0.3, ease: [0.16, 1, 0.3, 1] }}
            className="flex flex-col justify-between p-7 sm:p-8 border border-dashed border-white/20 bg-[#080808]"
          >
            <div>
              <span className="font-mono text-xs text-zinc-500">06.</span>
              <h3 className="mt-6 font-display text-2xl font-bold uppercase tracking-wide text-white">
                Consultoria de Visagismo
              </h3>
              <p className="mt-3 text-sm text-zinc-400 leading-relaxed">
                Em dúvida sobre qual corte ou formato de barba combina mais com o seu rosto? Nossa
                equipe avalia o caimento ideal na hora do atendimento.
              </p>
            </div>

            <div className="mt-8 pt-6 border-t border-white/10">
              <a
                href="#agendamento"
                className="inline-flex items-center justify-center w-full py-3 px-5 text-xs font-semibold tracking-wider uppercase border border-white/30 text-white hover:bg-white hover:text-black transition-colors whitespace-nowrap"
              >
                Reservar Horário Personalizado
              </a>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};
