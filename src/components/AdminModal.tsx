import React, { useEffect, useState } from 'react';
import { RotateCcw, Save, X } from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import type { ShopSettings } from '../types';

interface AdminModalProps {
  isOpen: boolean;
  settings: ShopSettings;
  onSave: (updated: ShopSettings) => void;
  onReset: () => void;
  onClose: () => void;
}

export const AdminModal: React.FC<AdminModalProps> = ({
  isOpen,
  settings,
  onSave,
  onReset,
  onClose,
}) => {
  const [draft, setDraft] = useState<ShopSettings>(settings);
  const [savedFeedback, setSavedFeedback] = useState(false);

  useEffect(() => {
    if (isOpen) {
      setDraft(settings);
      setSavedFeedback(false);
    }
  }, [isOpen, settings]);

  useEffect(() => {
    if (!isOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [isOpen, onClose]);

  const handlePriceChange = (id: string, value: string) => {
    const parsed = Number(value);
    setDraft((prev) => ({
      ...prev,
      services: prev.services.map((s) =>
        s.id === id ? { ...s, price: Number.isFinite(parsed) && parsed >= 0 ? parsed : 0 } : s
      ),
    }));
  };

  const handleDurationChange = (id: string, duration: string) => {
    setDraft((prev) => ({
      ...prev,
      services: prev.services.map((s) => (s.id === id ? { ...s, duration } : s)),
    }));
  };

  const handleHourChange = (
    id: string,
    field: 'days' | 'hours' | 'isClosed',
    value: string | boolean
  ) => {
    setDraft((prev) => ({
      ...prev,
      openingHours: prev.openingHours.map((item) =>
        item.id === id ? { ...item, [field]: value } : item
      ),
    }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSave(draft);
    setSavedFeedback(true);
    setTimeout(() => {
      onClose();
    }, 600);
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.18 }}
          role="dialog"
          aria-modal="true"
          aria-label="Painel do Administrador - Chado Dog Barber"
          onClick={onClose}
          className="fixed inset-0 z-50 bg-black/90 backdrop-blur-sm flex items-center justify-center p-4"
        >
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 16 }}
            transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-3xl max-h-[88vh] overflow-y-auto bg-[#0D0D0D] border border-white/20 p-6 sm:p-8"
          >
            <div className="flex items-start justify-between gap-4 pb-6 border-b border-white/10">
              <div>
                <p className="text-xs uppercase tracking-[0.2em] text-zinc-400">
                  Administração
                </p>
                <h2 className="mt-1 font-display text-2xl sm:text-3xl font-bold uppercase text-white">
                  Configurações da Barbearia
                </h2>
                <p className="mt-1 text-xs text-zinc-400">
                  Edite preços dos serviços, localização no mapa, Instagram e horários de funcionamento.
                </p>
              </div>
              <button
                type="button"
                onClick={onClose}
                aria-label="Fechar painel"
                className="w-10 h-10 flex items-center justify-center border border-white/15 text-zinc-300 hover:text-white hover:border-white transition-colors shrink-0"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleSubmit} className="mt-6 space-y-8">
              {/* 1. Service Prices */}
              <div>
                <h3 className="font-display text-lg uppercase tracking-wider text-white mb-4">
                  Preços e Duração dos Serviços
                </h3>
                <div className="space-y-3">
                  {draft.services.map((service) => (
                    <div
                      key={service.id}
                      className="grid grid-cols-1 sm:grid-cols-12 gap-3 items-center p-3.5 bg-[#070707] border border-white/10"
                    >
                      <div className="sm:col-span-5">
                        <span className="text-sm font-semibold text-white">
                          {service.name}
                        </span>
                      </div>
                      <div className="sm:col-span-3">
                        <label className="block text-[11px] text-zinc-500 mb-1">
                          Preço (R$)
                        </label>
                        <input
                          type="number"
                          min="0"
                          step="1"
                          value={service.price}
                          onChange={(e) => handlePriceChange(service.id, e.target.value)}
                          className="w-full px-3 py-2 bg-[#121212] border border-white/15 text-white text-sm font-mono tabular-nums focus:outline-none focus:border-white"
                        />
                      </div>
                      <div className="sm:col-span-4">
                        <label className="block text-[11px] text-zinc-500 mb-1">
                          Duração média
                        </label>
                        <input
                          type="text"
                          value={service.duration}
                          onChange={(e) =>
                            handleDurationChange(service.id, e.target.value)
                          }
                          className="w-full px-3 py-2 bg-[#121212] border border-white/15 text-white text-sm focus:outline-none focus:border-white"
                        />
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* 2. Location & Google Maps */}
              <div className="pt-6 border-t border-white/10">
                <h3 className="font-display text-lg uppercase tracking-wider text-white mb-4">
                  Endereço e Mapa (Google Maps)
                </h3>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs text-zinc-400 mb-1.5">
                      Rua e Número
                    </label>
                    <input
                      type="text"
                      value={draft.addressLine}
                      onChange={(e) =>
                        setDraft((prev) => ({ ...prev, addressLine: e.target.value }))
                      }
                      className="w-full px-3.5 py-2.5 bg-[#070707] border border-white/15 text-white text-sm focus:outline-none focus:border-white"
                    />
                  </div>
                  <div>
                    <label className="block text-xs text-zinc-400 mb-1.5">
                      Bairro, Cidade e CEP
                    </label>
                    <input
                      type="text"
                      value={draft.neighborhoodCity}
                      onChange={(e) =>
                        setDraft((prev) => ({
                          ...prev,
                          neighborhoodCity: e.target.value,
                        }))
                      }
                      className="w-full px-3.5 py-2.5 bg-[#070707] border border-white/15 text-white text-sm focus:outline-none focus:border-white"
                    />
                  </div>
                  <div className="sm:col-span-2">
                    <label className="block text-xs text-zinc-400 mb-1.5">
                      Busca ou Coordenadas do Google Maps (ex.: Endereço completo ou -29.1678, -51.1794)
                    </label>
                    <input
                      type="text"
                      value={draft.mapQuery}
                      onChange={(e) =>
                        setDraft((prev) => ({ ...prev, mapQuery: e.target.value }))
                      }
                      className="w-full px-3.5 py-2.5 bg-[#070707] border border-white/15 text-white text-sm focus:outline-none focus:border-white"
                    />
                  </div>
                </div>
              </div>

              {/* 3. Instagram & WhatsApp */}
              <div className="pt-6 border-t border-white/10">
                <h3 className="font-display text-lg uppercase tracking-wider text-white mb-4">
                  Instagram & WhatsApp
                </h3>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                  <div>
                    <label className="block text-xs text-zinc-400 mb-1.5">
                      WhatsApp (somente dígitos)
                    </label>
                    <input
                      type="text"
                      value={draft.whatsappNumber}
                      onChange={(e) =>
                        setDraft((prev) => ({
                          ...prev,
                          whatsappNumber: e.target.value,
                        }))
                      }
                      className="w-full px-3.5 py-2.5 bg-[#070707] border border-white/15 text-white text-sm font-mono focus:outline-none focus:border-white"
                    />
                  </div>
                  <div>
                    <label className="block text-xs text-zinc-400 mb-1.5">
                      Instagram (@perfil)
                    </label>
                    <input
                      type="text"
                      value={draft.instagramHandle}
                      onChange={(e) =>
                        setDraft((prev) => ({
                          ...prev,
                          instagramHandle: e.target.value,
                        }))
                      }
                      className="w-full px-3.5 py-2.5 bg-[#070707] border border-white/15 text-white text-sm focus:outline-none focus:border-white"
                    />
                  </div>
                  <div>
                    <label className="block text-xs text-zinc-400 mb-1.5">
                      Link completo do Instagram
                    </label>
                    <input
                      type="url"
                      value={draft.instagramUrl}
                      onChange={(e) =>
                        setDraft((prev) => ({
                          ...prev,
                          instagramUrl: e.target.value,
                        }))
                      }
                      className="w-full px-3.5 py-2.5 bg-[#070707] border border-white/15 text-white text-sm focus:outline-none focus:border-white"
                    />
                  </div>
                </div>
              </div>

              {/* 4. Opening Hours */}
              <div className="pt-6 border-t border-white/10">
                <h3 className="font-display text-lg uppercase tracking-wider text-white mb-4">
                  Horários de Funcionamento
                </h3>
                <div className="space-y-3">
                  {draft.openingHours.map((item) => (
                    <div
                      key={item.id}
                      className="grid grid-cols-1 sm:grid-cols-12 gap-3 items-center p-3 bg-[#070707] border border-white/10"
                    >
                      <div className="sm:col-span-5">
                        <input
                          type="text"
                          value={item.days}
                          onChange={(e) =>
                            handleHourChange(item.id, 'days', e.target.value)
                          }
                          aria-label="Dias"
                          className="w-full px-3 py-2 bg-[#121212] border border-white/15 text-white text-sm focus:outline-none focus:border-white"
                        />
                      </div>
                      <div className="sm:col-span-4">
                        <input
                          type="text"
                          value={item.hours}
                          onChange={(e) =>
                            handleHourChange(item.id, 'hours', e.target.value)
                          }
                          aria-label="Horário"
                          className="w-full px-3 py-2 bg-[#121212] border border-white/15 text-white text-sm font-mono focus:outline-none focus:border-white"
                        />
                      </div>
                      <div className="sm:col-span-3 flex items-center gap-2">
                        <input
                          id={`closed-${item.id}`}
                          type="checkbox"
                          checked={Boolean(item.isClosed)}
                          onChange={(e) =>
                            handleHourChange(item.id, 'isClosed', e.target.checked)
                          }
                          className="w-4 h-4 accent-white"
                        />
                        <label
                          htmlFor={`closed-${item.id}`}
                          className="text-xs text-zinc-300 cursor-pointer"
                        >
                          Fechado
                        </label>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Footer Actions */}
              <div className="pt-6 border-t border-white/10 flex flex-wrap items-center justify-between gap-4">
                <button
                  type="button"
                  onClick={() => {
                    onReset();
                    onClose();
                  }}
                  className="inline-flex items-center gap-2 px-4 py-2.5 text-xs font-medium text-zinc-400 hover:text-white border border-white/15 hover:border-white/40 transition-colors"
                >
                  <RotateCcw className="w-3.5 h-3.5" />
                  <span>Restaurar padrão</span>
                </button>

                <div className="flex items-center gap-3">
                  {savedFeedback && (
                    <span className="text-xs text-white font-medium">
                      Alterações salvas!
                    </span>
                  )}
                  <button
                    type="button"
                    onClick={onClose}
                    className="px-4 py-2.5 text-xs font-medium text-zinc-300 hover:text-white border border-white/15 transition-colors"
                  >
                    Cancelar
                  </button>
                  <button
                    type="submit"
                    className="inline-flex items-center gap-2 px-6 py-2.5 text-xs font-semibold uppercase tracking-wider bg-white text-black hover:bg-zinc-200 transition-colors"
                  >
                    <Save className="w-3.5 h-3.5" />
                    <span>Salvar alterações</span>
                  </button>
                </div>
              </div>
            </form>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
