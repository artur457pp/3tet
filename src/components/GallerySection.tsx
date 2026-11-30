import React, { useEffect, useState } from 'react';
import { ChevronLeft, ChevronRight, Expand, X } from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import { GALLERY_ITEMS } from '../data/defaultSettings';
import type { GalleryItem } from '../types';
import { BrandCrestIcon } from './BarberIcons';

type CategoryFilter = 'Todos' | GalleryItem['category'];

const FILTERS: CategoryFilter[] = [
  'Todos',
  'Cortes & Degradê',
  'Barba & Navalha',
  'Ambiente',
];

export const GallerySection: React.FC = () => {
  const [activeFilter, setActiveFilter] = useState<CategoryFilter>('Todos');
  const [selectedIndex, setSelectedIndex] = useState<number | null>(null);
  const [brokenImages, setBrokenImages] = useState<Record<string, boolean>>({});

  const filteredItems =
    activeFilter === 'Todos'
      ? GALLERY_ITEMS
      : GALLERY_ITEMS.filter((item) => item.category === activeFilter);

  useEffect(() => {
    if (selectedIndex === null) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setSelectedIndex(null);
      if (e.key === 'ArrowRight') {
        setSelectedIndex((prev) =>
          prev === null ? null : (prev + 1) % filteredItems.length
        );
      }
      if (e.key === 'ArrowLeft') {
        setSelectedIndex((prev) =>
          prev === null
            ? null
            : (prev - 1 + filteredItems.length) % filteredItems.length
        );
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [selectedIndex, filteredItems.length]);

  const activeItem = selectedIndex !== null ? filteredItems[selectedIndex] : null;

  return (
    <section id="galeria" className="bg-[#060606] py-24 md:py-32">
      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        {/* Header & Interactive Filter Controls */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-12">
          <div>
            <p className="text-xs font-medium tracking-[0.2em] uppercase text-zinc-400">
              Portfólio & Cortes
            </p>
            <h2 className="mt-3 font-display text-3xl sm:text-4xl md:text-5xl font-bold uppercase tracking-tight text-white [text-wrap:balance]">
              GALERIA CHADO DOG
            </h2>
          </div>

          {/* Interactive filter buttons */}
          <div
            role="tablist"
            aria-label="Filtrar galeria"
            className="flex flex-wrap items-center gap-1.5 p-1 bg-[#111111] border border-white/10"
          >
            {FILTERS.map((cat) => {
              const isActive = activeFilter === cat;
              return (
                <button
                  key={cat}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => {
                    setActiveFilter(cat);
                    setSelectedIndex(null);
                  }}
                  className={`px-3.5 py-2 text-xs font-medium tracking-wide transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white ${
                    isActive
                      ? 'bg-white text-black font-semibold'
                      : 'text-zinc-400 hover:text-white'
                  }`}
                >
                  {cat}
                </button>
              );
            })}
          </div>
        </div>

        {/* Modern Monochrome Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredItems.map((item, idx) => {
            const hasFailed = brokenImages[item.id];
            return (
              <motion.button
                key={item.id}
                type="button"
                layout
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ duration: 0.45, delay: idx * 0.05, ease: [0.16, 1, 0.3, 1] }}
                onClick={() => setSelectedIndex(idx)}
                className="group relative text-left overflow-hidden border border-white/10 bg-[#101010] aspect-[4/5] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
              >
                {!hasFailed ? (
                  <img
                    src={item.imageSrc}
                    alt={`${item.title} - ${item.category} na Chado Dog Barber`}
                    referrerPolicy="no-referrer"
                    onError={() =>
                      setBrokenImages((prev) => ({ ...prev, [item.id]: true }))
                    }
                    className="w-full h-full object-cover grayscale contrast-115 transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-105"
                  />
                ) : (
                  <div className="w-full h-full flex flex-col items-center justify-center p-6 text-center bg-zinc-950">
                    <BrandCrestIcon className="w-10 h-10 text-white/25 mb-3" />
                    <span className="font-display uppercase tracking-wider text-sm text-zinc-400">
                      {item.title}
                    </span>
                  </div>
                )}

                {/* Scrim & Hover Reveal */}
                <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/30 to-transparent opacity-80 group-hover:opacity-95 transition-opacity duration-300" />

                <div className="absolute top-4 right-4 w-9 h-9 flex items-center justify-center bg-black/60 border border-white/20 text-white opacity-0 group-hover:opacity-100 transition-opacity duration-200">
                  <Expand className="w-4 h-4" />
                </div>

                <div className="absolute inset-x-0 bottom-0 p-6 transform transition-transform duration-300 group-hover:-translate-y-1">
                  <div className="text-xs text-zinc-400 mb-1.5">{item.category}</div>
                  <h3 className="font-display text-xl font-bold uppercase tracking-wide text-white">
                    {item.title}
                  </h3>
                  <p className="mt-1.5 text-xs sm:text-sm text-zinc-300 line-clamp-2 opacity-90">
                    {item.subtitle}
                  </p>
                </div>
              </motion.button>
            );
          })}
        </div>
      </div>

      {/* Lightbox Modal */}
      <AnimatePresence>
        {activeItem && selectedIndex !== null && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            role="dialog"
            aria-modal="true"
            aria-label={activeItem.title}
            onClick={() => setSelectedIndex(null)}
            className="fixed inset-0 z-50 bg-black/95 backdrop-blur-md flex items-center justify-center p-4 sm:p-8"
          >
            <div
              onClick={(e) => e.stopPropagation()}
              className="relative max-w-4xl w-full bg-[#0A0A0A] border border-white/15 overflow-hidden"
            >
              <button
                type="button"
                onClick={() => setSelectedIndex(null)}
                aria-label="Fechar visualização"
                className="absolute top-4 right-4 z-10 w-10 h-10 flex items-center justify-center bg-black/80 border border-white/20 text-white hover:bg-white hover:text-black transition-colors"
              >
                <X className="w-5 h-5" />
              </button>

              <div className="grid grid-cols-1 md:grid-cols-12">
                <div className="md:col-span-7 bg-black flex items-center justify-center max-h-[70vh] overflow-hidden">
                  <img
                    src={activeItem.imageSrc}
                    alt={activeItem.title}
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover grayscale contrast-115"
                  />
                </div>
                <div className="md:col-span-5 p-6 sm:p-8 flex flex-col justify-between border-t md:border-t-0 md:border-l border-white/10">
                  <div>
                    <div className="text-xs text-zinc-400 uppercase tracking-widest">
                      {activeItem.category}
                    </div>
                    <h3 className="mt-3 font-display text-2xl sm:text-3xl font-bold uppercase text-white">
                      {activeItem.title}
                    </h3>
                    <p className="mt-4 text-sm text-zinc-300 leading-relaxed">
                      {activeItem.subtitle}
                    </p>
                  </div>

                  <div className="mt-8 pt-6 border-t border-white/10 flex items-center justify-between gap-3">
                    <div className="flex items-center gap-2">
                      <button
                        type="button"
                        aria-label="Foto anterior"
                        onClick={() =>
                          setSelectedIndex(
                            (selectedIndex - 1 + filteredItems.length) %
                              filteredItems.length
                          )
                        }
                        className="w-10 h-10 flex items-center justify-center border border-white/20 text-white hover:bg-white hover:text-black transition-colors"
                      >
                        <ChevronLeft className="w-4 h-4" />
                      </button>
                      <button
                        type="button"
                        aria-label="Próxima foto"
                        onClick={() =>
                          setSelectedIndex((selectedIndex + 1) % filteredItems.length)
                        }
                        className="w-10 h-10 flex items-center justify-center border border-white/20 text-white hover:bg-white hover:text-black transition-colors"
                      >
                        <ChevronRight className="w-4 h-4" />
                      </button>
                    </div>

                    <a
                      href="#agendamento"
                      onClick={() => setSelectedIndex(null)}
                      className="px-4 py-2.5 text-xs font-semibold uppercase tracking-wider bg-white text-black hover:bg-zinc-200 transition-colors whitespace-nowrap"
                    >
                      Agendar Corte
                    </a>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
};
