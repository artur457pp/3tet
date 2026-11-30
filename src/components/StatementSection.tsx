import React from 'react';
import { motion } from 'motion/react';
import { BrandCrestIcon } from './BarberIcons';

const PILLARS = [
  {
    number: '01',
    title: 'Técnica de Precisão',
    text: 'Transições limpas, simetria de visagismo e acabamento na navalha em cada atendimento.',
  },
  {
    number: '02',
    title: 'Ambiente Masculino Urbano',
    text: 'Design monocromático sofisticado, climatizado e pensado para você desacelerar.',
  },
  {
    number: '03',
    title: 'Higiene e Ritual',
    text: 'Ferramentas esterilizadas, toalha quente aromatizada e produtos de alta performance.',
  },
];

export const StatementSection: React.FC = () => {
  return (
    <section className="relative bg-[#0B0B0B] border-y border-white/10 py-20 md:py-28 overflow-hidden">
      {/* Subtle monochrome barber stripe hairline accent */}
      <div className="absolute top-0 inset-x-0 h-1.5 barber-stripe-hairline opacity-60" />

      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
          className="text-center max-w-4xl mx-auto"
        >
          <div className="inline-flex items-center gap-3 text-xs tracking-[0.22em] uppercase text-zinc-400 mb-5">
            <span className="w-8 h-[1px] bg-white/30" />
            <BrandCrestIcon className="w-5 h-5 text-white" />
            <span className="w-8 h-[1px] bg-white/30" />
          </div>

          <h2 className="font-display text-white font-bold uppercase tracking-tight leading-[1.02] text-[clamp(2.25rem,5vw,4.5rem)] [text-wrap:balance]">
            SEU VISUAL, SUA IDENTIDADE
          </h2>

          <p className="mt-5 text-base sm:text-lg text-zinc-400 max-w-2xl mx-auto leading-relaxed">
            Na Chado Dog Barber, cada linha de navalha e cada graduação de fade são pensadas para
            refletir sua presença dentro e fora da cadeira.
          </p>
        </motion.div>

        <div className="mt-14 md:mt-16 grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-8">
          {PILLARS.map((item, idx) => (
            <motion.div
              key={item.number}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{ duration: 0.5, delay: idx * 0.08, ease: [0.16, 1, 0.3, 1] }}
              className="border border-white/10 bg-[#101010] p-7 hover:border-white/25 transition-colors"
            >
              <span className="font-mono text-xs text-zinc-500 tabular-nums">{item.number}.</span>
              <h3 className="mt-3 font-display text-xl font-semibold uppercase tracking-wide text-white">
                {item.title}
              </h3>
              <p className="mt-2.5 text-sm text-zinc-400 leading-relaxed">{item.text}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};
