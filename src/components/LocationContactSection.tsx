import React from 'react';
import { Clock, ExternalLink, Instagram, MapPin, Settings2 } from 'lucide-react';
import { motion } from 'motion/react';
import type { ShopSettings } from '../types';
import { WhatsAppIcon } from './BarberIcons';

interface LocationContactSectionProps {
  settings: ShopSettings;
  onOpenAdmin: () => void;
}

const formatPhoneDisplay = (raw: string): string => {
  const digits = raw.replace(/\D/g, '');
  if (digits.length === 10) {
    return `(${digits.slice(0, 2)}) ${digits.slice(2, 6)}-${digits.slice(6)}`;
  }
  if (digits.length === 11) {
    return `(${digits.slice(0, 2)}) ${digits.slice(2, 7)}-${digits.slice(7)}`;
  }
  return raw;
};

export const LocationContactSection: React.FC<LocationContactSectionProps> = ({
  settings,
  onOpenAdmin,
}) => {
  const cleanPhone = settings.whatsappNumber.replace(/\D/g, '');
  const directWhatsappUrl = `https://wa.me/${cleanPhone}?text=${encodeURIComponent(
    'Olá! Gostaria de falar com a CHADO DOG BARBER.'
  )}`;
  const mapsEmbedUrl = `https://maps.google.com/maps?q=${encodeURIComponent(
    settings.mapQuery
  )}&t=&z=16&ie=UTF8&iwloc=&output=embed`;
  const mapsExternalUrl = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
    settings.mapQuery
  )}`;

  return (
    <section id="localizacao" className="bg-[#060606] py-24 md:py-32">
      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12 md:mb-16">
          <div>
            <p className="text-xs font-medium tracking-[0.2em] uppercase text-zinc-400">
              Localização & Atendimento
            </p>
            <h2 className="mt-3 font-display text-3xl sm:text-4xl md:text-5xl font-bold uppercase tracking-tight text-white [text-wrap:balance]">
              VISITE A CHADO DOG BARBER
            </h2>
          </div>

          <button
            type="button"
            onClick={onOpenAdmin}
            className="inline-flex items-center gap-2 px-3.5 py-2 text-xs font-medium text-zinc-300 hover:text-white border border-white/15 hover:border-white/40 bg-[#101010] transition-colors self-start md:self-auto whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
          >
            <Settings2 className="w-3.5 h-3.5" />
            <span>Configurar local, Instagram e horários</span>
          </button>
        </div>

        {/* 2-Column Split: Map + Contact/Hours */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-stretch">
          {/* Left: Configurable Google Maps Embed */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-7 flex flex-col border border-white/15 bg-[#0E0E0E] overflow-hidden"
          >
            <div className="relative flex-1 min-h-[340px] sm:min-h-[420px] bg-[#121212]">
              <iframe
                title={`Mapa de localização - ${settings.addressLine}`}
                src={mapsEmbedUrl}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                className="w-full h-full min-h-[340px] sm:min-h-[420px] border-0 grayscale contrast-125 invert-[0.9] hue-rotate-180"
              />
            </div>

            <div className="p-5 sm:p-6 border-t border-white/10 flex flex-col sm:flex-row sm:items-center justify-between gap-4 bg-[#0B0B0B]">
              <div className="flex items-start gap-3">
                <MapPin className="w-5 h-5 text-white shrink-0 mt-0.5" />
                <div>
                  <p className="text-sm font-semibold text-white">{settings.addressLine}</p>
                  <p className="text-xs text-zinc-400 mt-0.5">{settings.neighborhoodCity}</p>
                </div>
              </div>

              <a
                href={mapsExternalUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 px-4 py-2.5 text-xs font-semibold uppercase tracking-wider border border-white/25 text-white hover:bg-white hover:text-black transition-colors whitespace-nowrap shrink-0"
              >
                <span>Abrir no Google Maps</span>
                <ExternalLink className="w-3.5 h-3.5" />
              </a>
            </div>
          </motion.div>

          {/* Right: Contact & Editable Opening Hours */}
          <motion.div
            id="contato"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.55, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-5 flex flex-col justify-between gap-6"
          >
            {/* Highlighted WhatsApp Card */}
            <div className="p-7 border border-white/20 bg-[#111111]">
              <div className="text-xs uppercase tracking-[0.2em] text-zinc-400">
                Contato Direto
              </div>
              <h3 className="mt-2 font-display text-2xl font-bold uppercase text-white">
                Fale Conosco no WhatsApp
              </h3>
              <p className="mt-2 font-mono text-lg text-white tabular-nums">
                {formatPhoneDisplay(settings.whatsappNumber)}
              </p>

              <a
                href={directWhatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-5 inline-flex items-center justify-center gap-2.5 w-full py-3.5 px-5 bg-white text-black font-display text-sm font-bold uppercase tracking-[0.12em] hover:bg-zinc-200 transition-colors btn-shine btn-shine-dark"
              >
                <WhatsAppIcon className="w-4 h-4" />
                <span>Chamar no WhatsApp</span>
              </a>

              {/* Configurable Instagram Link */}
              <div className="mt-6 pt-5 border-t border-white/10 flex items-center justify-between gap-4">
                <div className="flex items-center gap-3 min-w-0">
                  <Instagram className="w-5 h-5 text-white shrink-0" />
                  <div className="min-w-0">
                    <div className="text-xs text-zinc-400">Instagram Oficial</div>
                    <div className="text-sm font-medium text-white truncate">
                      {settings.instagramHandle}
                    </div>
                  </div>
                </div>
                <a
                  href={settings.instagramUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-semibold uppercase tracking-wider border border-white/20 text-white hover:bg-white hover:text-black transition-colors whitespace-nowrap shrink-0"
                >
                  <span>Seguir</span>
                  <ExternalLink className="w-3 h-3" />
                </a>
              </div>
            </div>

            {/* Editable Opening Hours */}
            <div className="p-7 border border-white/10 bg-[#0D0D0D]">
              <div className="flex items-center gap-2.5 mb-5">
                <Clock className="w-4 h-4 text-white" />
                <h3 className="font-display text-xl font-bold uppercase tracking-wide text-white">
                  Horários de Funcionamento
                </h3>
              </div>

              <dl className="divide-y divide-white/10">
                {settings.openingHours.map((item) => (
                  <div
                    key={item.id}
                    className="py-3 flex items-center justify-between gap-4 text-sm"
                  >
                    <dt className="text-zinc-300">{item.days}</dt>
                    <dd
                      className={`font-mono tabular-nums ${
                        item.isClosed ? 'text-zinc-500' : 'text-white font-medium'
                      }`}
                    >
                      {item.hours}
                    </dd>
                  </div>
                ))}
              </dl>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};
