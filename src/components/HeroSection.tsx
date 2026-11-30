import React, { useRef, useState } from 'react';
import { ArrowDownRight } from 'lucide-react';
import { motion, useScroll, useTransform } from 'motion/react';
import { HERO_IMAGE } from '../data/defaultSettings';
import { BrandCrestIcon } from './BarberIcons';

export const HeroSection: React.FC = () => {
  const sectionRef = useRef<HTMLElement>(null);
  const [imgError, setImgError] = useState(false);

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start start', 'end start'],
  });

  const bgY = useTransform(scrollYProgress, [0, 1], ['0%', '22%']);
  const bgScale = useTransform(scrollYProgress, [0, 1], [1.04, 1.14]);
  const contentOpacity = useTransform(scrollYProgress, [0, 0.85], [1, 0.25]);

  return (
    <section
      id="inicio"
      ref={sectionRef}
      className="relative min-h-[92vh] md:min-h-screen flex items-end md:items-center overflow-hidden bg-[#060606] pt-24 pb-16 md:py-28"
    >
      {/* Parallax Monochrome Backdrop */}
      <motion.div
        style={{ y: bgY, scale: bgScale }}
        className="absolute inset-0 z-0 pointer-events-none will-change-transform"
      >
        {!imgError ? (
          <img
            src={HERO_IMAGE}
            alt="Barbeiro profissional realizando corte degradê de precisão na Chado Dog Barber em Caxias do Sul"
            referrerPolicy="no-referrer"
            onError={() => setImgError(true)}
            className="w-full h-full object-cover object-center grayscale contrast-115"
          />
        ) : (
          <div className="w-full h-full bg-gradient-to-br from-zinc-900 via-[#0a0a0a] to-black flex items-center justify-center">
            <BrandCrestIcon className="w-24 h-24 text-white/15" />
          </div>
        )}
        {/* Measured scrims for guaranteed 4.5:1+ WCAG AA contrast */}
        <div className="absolute inset-0 bg-gradient-to-r from-[#060606]/95 via-[#060606]/70 to-[#060606]/30" />
        <div className="absolute inset-0 bg-gradient-to-t from-[#060606] via-transparent to-[#060606]/60" />
      </motion.div>

      {/* Main Content */}
      <motion.div
        style={{ opacity: contentOpacity }}
        className="relative z-10 max-w-7xl mx-auto w-full px-5 sm:px-8"
      >
        <div className="max-w-3xl">
          {/* Crest & Brand Highlight */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
            className="flex items-center gap-3.5 mb-6"
          >
            <BrandCrestIcon className="w-7 h-7 text-white shrink-0" />
            <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1 text-xs sm:text-sm tracking-[0.2em] uppercase text-zinc-300 font-medium">
              <span className="text-white font-semibold">CHADO DOG BARBER</span>
              <span aria-hidden="true" className="text-zinc-500">
                ·
              </span>
              <span>Caxias do Sul, RS</span>
            </div>
          </motion.div>

          {/* Commanding Headline */}
          <motion.h1
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
            className="font-display text-white font-bold uppercase tracking-tight leading-[0.96] text-[clamp(2.65rem,6.5vw,5.5rem)] [text-wrap:balance]"
          >
            MAIS QUE UM CORTE.
            <br />
            UM ESTILO.
          </motion.h1>

          {/* Subtitle */}
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, delay: 0.16, ease: [0.16, 1, 0.3, 1] }}
            className="mt-6 text-base sm:text-lg md:text-xl text-zinc-300 max-w-xl leading-relaxed"
          >
            Seu estilo começa aqui. Experimente o padrão Chado Dog Barber.
          </motion.p>

          {/* Single Dominant Primary CTA with Shine Sweep */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, delay: 0.24, ease: [0.16, 1, 0.3, 1] }}
            className="mt-9 flex flex-wrap items-center gap-5"
          >
            <a
              href="#agendamento"
              className="group inline-flex items-center justify-center gap-3 px-8 py-4 sm:px-10 sm:py-5 bg-white text-black font-display text-base sm:text-lg font-bold tracking-[0.12em] uppercase hover:bg-zinc-100 transition-all duration-200 btn-shine btn-shine-dark shadow-[0_12px_40px_rgba(255,255,255,0.14)] whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-4 focus-visible:ring-offset-[#060606]"
            >
              <span>AGENDAR MEU HORÁRIO</span>
              <ArrowDownRight className="w-5 h-5 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:translate-y-0.5" />
            </a>

            <a
              href="#servicos"
              className="inline-flex items-center py-3 px-2 text-sm font-medium tracking-wide text-zinc-300 hover:text-white border-b border-white/25 hover:border-white transition-colors whitespace-nowrap shrink-0"
            >
              Explorar serviços
            </a>
          </motion.div>

          {/* Clean unboxed editorial metadata strip */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.7, delay: 0.34 }}
            className="mt-12 pt-6 border-t border-white/15 flex flex-wrap items-center gap-x-5 gap-y-2 text-xs sm:text-sm text-zinc-400"
          >
            <span>Cortes de Precisão</span>
            <span aria-hidden="true">·</span>
            <span>Degradê Navalhado</span>
            <span aria-hidden="true">·</span>
            <span>Barboterapia Tradicional</span>
            <span aria-hidden="true">·</span>
            <span>Atendimento em Caxias do Sul</span>
          </motion.div>
        </div>
      </motion.div>
    </section>
  );
};
