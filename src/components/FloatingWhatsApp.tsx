import React from 'react';
import { WhatsAppIcon } from './BarberIcons';

interface FloatingWhatsAppProps {
  whatsappNumber: string;
}

export const FloatingWhatsApp: React.FC<FloatingWhatsAppProps> = ({ whatsappNumber }) => {
  const cleanPhone = whatsappNumber.replace(/\D/g, '');
  const url = `https://wa.me/${cleanPhone}?text=${encodeURIComponent(
    'Olá! Vim pelo site da CHADO DOG BARBER e gostaria de informações.'
  )}`;

  return (
    <a
      href={url}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Conversar pelo WhatsApp com a Chado Dog Barber"
      className="fixed bottom-5 right-5 z-40 group inline-flex items-center gap-2.5 px-4 py-3 sm:px-5 sm:py-3.5 bg-white text-black border border-black/15 shadow-[0_10px_30px_rgba(0,0,0,0.65)] hover:bg-zinc-100 transition-transform duration-200 hover:-translate-y-0.5 btn-shine btn-shine-dark focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-black"
    >
      <WhatsAppIcon className="w-5 h-5 shrink-0" />
      <span className="hidden sm:inline font-display text-xs font-bold uppercase tracking-[0.12em] whitespace-nowrap">
        WhatsApp
      </span>
    </a>
  );
};
