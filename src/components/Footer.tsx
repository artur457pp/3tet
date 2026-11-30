import React from 'react';
import { Settings2 } from 'lucide-react';
import type { ShopSettings } from '../types';
import { BrandCrestIcon, WhatsAppIcon } from './BarberIcons';

interface FooterProps {
  settings: ShopSettings;
  onOpenAdmin: () => void;
}

const FOOTER_LINKS = [
  { href: '#inicio', label: 'Início' },
  { href: '#sobre', label: 'Sobre Nós' },
  { href: '#servicos', label: 'Serviços' },
  { href: '#galeria', label: 'Galeria' },
  { href: '#agendamento', label: 'Agendamento' },
  { href: '#localizacao', label: 'Localização' },
];

export const Footer: React.FC<FooterProps> = ({ settings, onOpenAdmin }) => {
  const cleanPhone = settings.whatsappNumber.replace(/\D/g, '');
  const whatsappUrl = `https://wa.me/${cleanPhone}?text=${encodeURIComponent(
    'Olá! Gostaria de falar com a CHADO DOG BARBER.'
  )}`;

  return (
    <footer className="bg-[#050505] border-t border-white/10 pt-16 pb-12">
      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 pb-12 border-b border-white/10">
          {/* Brand Column */}
          <div className="md:col-span-5">
            <div className="flex items-center gap-3">
              <BrandCrestIcon className="w-7 h-7 text-white" />
              <span className="font-display text-2xl font-bold uppercase tracking-[0.12em] text-white">
                CHADO DOG BARBER
              </span>
            </div>
            <p className="mt-4 text-sm text-zinc-400 max-w-sm leading-relaxed">
              Mais que um corte. Um estilo. Barbearia de alto padrão em Caxias do Sul – RS.
            </p>
            <p className="mt-3 text-xs uppercase tracking-widest text-zinc-500">
              Caxias do Sul · Rio Grande do Sul
            </p>
          </div>

          {/* Links Column */}
          <div className="md:col-span-4">
            <h3 className="font-display text-sm font-semibold uppercase tracking-[0.18em] text-zinc-400 mb-4">
              Navegação
            </h3>
            <ul className="grid grid-cols-2 gap-y-2.5 gap-x-4 text-sm">
              {FOOTER_LINKS.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    className="text-zinc-300 hover:text-white transition-colors"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* WhatsApp Action Column */}
          <div className="md:col-span-3 flex flex-col items-start md:items-end justify-between gap-4">
            <div className="md:text-right">
              <div className="text-xs uppercase tracking-[0.18em] text-zinc-400">
                Atendimento
              </div>
              <p className="mt-1 text-sm text-zinc-300">{settings.addressLine}</p>
            </div>

            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2.5 px-5 py-3 bg-white text-black font-display text-xs font-bold uppercase tracking-[0.14em] hover:bg-zinc-200 transition-colors btn-shine btn-shine-dark whitespace-nowrap"
            >
              <WhatsAppIcon className="w-4 h-4" />
              <span>WhatsApp Oficial</span>
            </a>
          </div>
        </div>

        {/* Bottom Legal & Admin Trigger */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-zinc-500">
          <p>
            © {new Date().getFullYear()} CHADO DOG BARBER · Caxias do Sul - RS. Todos os direitos reservados.
          </p>

          <button
            type="button"
            onClick={onOpenAdmin}
            className="inline-flex items-center gap-1.5 text-zinc-400 hover:text-white transition-colors"
          >
            <Settings2 className="w-3.5 h-3.5" />
            <span>Painel do Administrador</span>
          </button>
        </div>
      </div>
    </footer>
  );
};
