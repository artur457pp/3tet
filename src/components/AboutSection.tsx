import React, { useRef, useState } from 'react';
import { motion, useScroll, useTransform } from 'motion/react';
import { ABOUT_IMAGE } from '../data/defaultSettings';
import { BrandCrestIcon } from './BarberIcons';

export const AboutSection: React.FC = () => {
  const containerRef = useRef<HTMLDivElement>(null);
  const [imgError, setImgError] = useState(false);

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start end', 'end start'],
  });

  const imgY = useTransform(scrollYProgress, [0, 1], ['-6%', '6%']);

  return (
    <section id="sobre" ref={containerRef} className="bg-[#060606] py-24 md:py-32">
      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-stretch">
          {/* Left: Parallax Architectural Interior Photo */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-6 relative overflow-hidden border border-white/10 min-h-[340px] sm:min-h-[420px] lg:min-h-[520px] bg-[#111111]"
          >
            <motion.div style={{ y: imgY }} className="w-full h-[114%] -mt-[7%] will-change-transform">
              {!imgError ? (
                <img
                  src={ABOUT_IMAGE}
                  alt="Interior sofisticado da barbearia Chado Dog Barber em Caxias do Sul"
                  referrerPolicy="no-referrer"
                  onError={() => setImgError(true)}
                  className="w-full h-full object-cover grayscale contrast-115"
                />
              ) : (
                <div className="w-full h-full flex flex-col items-center justify-center bg-zinc-950 p-8 text-center">
                  <BrandCrestIcon className="w-12 h-12 text-white/30 mb-3" />
                  <p className="font-display text-lg uppercase tracking-widest text-zinc-400">
                    CHADO DOG BARBER
                  </p>
                </div>
              )}
            </motion.div>
            <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-black/20 pointer-events-none" />
            <div className="absolute bottom-5 left-5 right-5 flex items-center justify-between text-xs tracking-widest uppercase text-zinc-300">
              <span>Caxias do Sul · RS</span>
              <span>Ambiente Exclusivo</span>
            </div>
          </motion.div>

          {/* Right: Story & Positioning */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.65, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-6 flex flex-col justify-center"
          >
            <p className="text-xs font-medium tracking-[0.2em] uppercase text-zinc-400">
              Sobre Nós · A Marca
            </p>
            <h2 className="mt-3 font-display text-3xl sm:text-4xl md:text-5xl font-bold uppercase tracking-tight text-white leading-[1.05] [text-wrap:balance]">
              TRADIÇÃO URBANA E ALTO PADRÃO EM CAXIAS DO SUL
            </h2>

            <div className="mt-6 space-y-4 text-zinc-300 text-base leading-relaxed">
              <p>
                A <strong className="text-white font-semibold">Chado Dog Barber</strong> nasceu com
                um propósito claro: elevar o cuidado masculino em Caxias do Sul a um novo nível de
                exigência, técnica e autenticidade.
              </p>
              <p>
                Unimos a precisão do visagismo moderno à atmosfera clássica de uma barbearia de
                luxo. Do degradê navalhado ao ritual completo de barba com toalha quente, cada
                detalhe é executado sem pressa, com pontualidade e atendimento personalizado.
              </p>
              <p>
                Mais do que cortar cabelo ou alinhar a barba, entregamos confiança, postura e um
                espaço onde estilo e qualidade são inegociáveis.
              </p>
            </div>

            <div className="mt-10 pt-8 border-t border-white/10 grid grid-cols-3 gap-6">
              <div>
                <p className="font-display text-2xl sm:text-3xl font-bold text-white tabular-nums">
                  100%
                </p>
                <p className="mt-1 text-xs text-zinc-400">Foco no seu visagismo</p>
              </div>
              <div>
                <p className="font-display text-2xl sm:text-3xl font-bold text-white tabular-nums">
                  5+
                </p>
                <p className="mt-1 text-xs text-zinc-400">Serviços exclusivos</p>
              </div>
              <div>
                <p className="font-display text-2xl sm:text-3xl font-bold text-white">Caxias</p>
                <p className="mt-1 text-xs text-zinc-400">Rio Grande do Sul</p>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};
