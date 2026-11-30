import React, { useEffect, useState } from 'react';
import { Calendar, CheckCircle2, Clock, ExternalLink, Info } from 'lucide-react';
import { motion } from 'motion/react';
import { TIME_SLOTS } from '../data/defaultSettings';
import type { ServiceItem } from '../types';
import { WhatsAppIcon } from './BarberIcons';
import { formatPriceBRL } from './ServicesSection';

interface BookingSectionProps {
  services: ServiceItem[];
  whatsappNumber: string;
  selectedServiceId: string;
  onSelectService: (id: string) => void;
}

interface ValidationErrors {
  name?: string;
  serviceId?: string;
  date?: string;
  time?: string;
}

const getTodayISO = (): string => {
  const now = new Date();
  const y = now.getFullYear();
  const m = String(now.getMonth() + 1).padStart(2, '0');
  const d = String(now.getDate()).padStart(2, '0');
  return `${y}-${m}-${d}`;
};

const formatDateBR = (isoDate: string): string => {
  if (!isoDate) return '';
  const parts = isoDate.split('-');
  if (parts.length !== 3) return isoDate;
  return `${parts[2]}/${parts[1]}/${parts[0]}`;
};

export const BookingSection: React.FC<BookingSectionProps> = ({
  services,
  whatsappNumber,
  selectedServiceId,
  onSelectService,
}) => {
  const [name, setName] = useState('');
  const [serviceId, setServiceId] = useState(
    selectedServiceId || services[0]?.id || ''
  );
  const [date, setDate] = useState(getTodayISO());
  const [time, setTime] = useState('14:30');
  const [customTime, setCustomTime] = useState('');
  const [useCustomTime, setUseCustomTime] = useState(false);
  const [notes, setNotes] = useState('');
  const [errors, setErrors] = useState<ValidationErrors>({});
  const [submittedUrl, setSubmittedUrl] = useState<string | null>(null);
  const [submittedMessage, setSubmittedMessage] = useState<string>('');

  useEffect(() => {
    if (selectedServiceId) {
      setServiceId(selectedServiceId);
    }
  }, [selectedServiceId]);

  const activeService = services.find((s) => s.id === serviceId) || services[0];
  const effectiveTime = useCustomTime ? customTime.trim() : time;

  const validate = (): boolean => {
    const nextErrors: ValidationErrors = {};
    if (!name.trim() || name.trim().length < 2) {
      nextErrors.name = 'Informe seu nome completo para o agendamento.';
    }
    if (!activeService) {
      nextErrors.serviceId = 'Selecione um serviço.';
    }
    if (!date) {
      nextErrors.date = 'Escolha uma data desejada.';
    } else if (date < getTodayISO()) {
      nextErrors.date = 'Escolha uma data igual ou posterior a hoje.';
    }
    if (!effectiveTime) {
      nextErrors.time = 'Selecione ou informe o horário desejado.';
    }
    setErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  };

  const buildWhatsAppMessage = (): string => {
    const formattedDate = formatDateBR(date);
    const obsText = notes.trim() ? notes.trim() : 'Nenhuma';
    const serviceLabel = activeService
      ? `${activeService.name} (${formatPriceBRL(activeService.price)})`
      : '';

    return [
      'Olá! Gostaria de agendar um horário na CHADO DOG BARBER.',
      '',
      `Nome: ${name.trim()}`,
      `Serviço: ${serviceLabel}`,
      `Data: ${formattedDate}`,
      `Horário: ${effectiveTime}`,
      `Observações: ${obsText}`,
      '',
      'Gostaria de confirmar minha reserva!',
    ].join('\n');
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;

    const cleanPhone = whatsappNumber.replace(/\D/g, '');
    const message = buildWhatsAppMessage();
    const encoded = encodeURIComponent(message);
    const url = `https://wa.me/${cleanPhone}?text=${encoded}`;

    setSubmittedMessage(message);
    setSubmittedUrl(url);

    // Trigger opening official wa.me link in new tab without window.open
    const anchor = document.createElement('a');
    anchor.href = url;
    anchor.target = '_blank';
    anchor.rel = 'noopener noreferrer';
    document.body.appendChild(anchor);
    anchor.click();
    document.body.removeChild(anchor);
  };

  return (
    <section
      id="agendamento"
      className="relative bg-[#0B0B0B] border-y border-white/10 py-24 md:py-32"
    >
      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-14 items-start">
          {/* Left Column: Booking Intro & Guidance */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-5"
          >
            <p className="text-xs font-medium tracking-[0.2em] uppercase text-zinc-400">
              Agendamento Online
            </p>
            <h2 className="mt-3 font-display text-3xl sm:text-4xl md:text-5xl font-bold uppercase tracking-tight text-white leading-[1.04] [text-wrap:balance]">
              SOLICITE SEU HORÁRIO PELO WHATSAPP
            </h2>

            <p className="mt-5 text-base text-zinc-300 leading-relaxed">
              Preencha os campos ao lado em poucos segundos. Ao enviar, nossa conversa no WhatsApp
              já abre com todos os detalhes organizados para verificação de disponibilidade.
            </p>

            {/* Clear confirmation policy notice */}
            <div className="mt-8 p-6 border border-white/15 bg-[#111111]">
              <div className="flex items-start gap-3.5">
                <Info className="w-5 h-5 text-white shrink-0 mt-0.5" />
                <div>
                  <h3 className="font-display text-base uppercase tracking-wider text-white font-semibold">
                    Como funciona a confirmação
                  </h3>
                  <p className="mt-1.5 text-sm text-zinc-400 leading-relaxed">
                    O envio da solicitação pelo formulário não garante a reserva automática. Seu
                    horário será confirmado diretamente pela equipe da Chado Dog Barber no WhatsApp.
                  </p>
                </div>
              </div>
            </div>

            {activeService && (
              <div className="mt-6 p-6 border border-white/10 bg-[#080808]">
                <div className="text-xs uppercase tracking-widest text-zinc-500">
                  Serviço selecionado
                </div>
                <div className="mt-2 flex items-baseline justify-between gap-4">
                  <span className="font-display text-xl uppercase text-white font-semibold">
                    {activeService.name}
                  </span>
                  <span className="font-display text-2xl font-bold text-white tabular-nums">
                    {formatPriceBRL(activeService.price)}
                  </span>
                </div>
                <div className="mt-1 text-xs text-zinc-400">
                  Duração estimada: {activeService.duration}
                </div>
              </div>
            )}
          </motion.div>

          {/* Right Column: Validated Booking Form */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.55, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-7 bg-[#101010] border border-white/15 p-6 sm:p-10"
          >
            <form onSubmit={handleSubmit} noValidate className="space-y-6">
              {/* Name */}
              <div>
                <label
                  htmlFor="booking-name"
                  className="block text-xs font-semibold uppercase tracking-wider text-zinc-300 mb-2"
                >
                  Seu Nome *
                </label>
                <input
                  id="booking-name"
                  type="text"
                  required
                  value={name}
                  onChange={(e) => {
                    setName(e.target.value);
                    if (errors.name) setErrors((prev) => ({ ...prev, name: undefined }));
                  }}
                  placeholder="Ex.: Lucas Almeida"
                  className="w-full px-4 py-3.5 bg-[#060606] border border-white/15 text-white placeholder:text-zinc-600 text-sm focus:outline-none focus:border-white transition-colors"
                />
                {errors.name && (
                  <p role="alert" className="mt-1.5 text-xs text-red-400">
                    {errors.name}
                  </p>
                )}
              </div>

              {/* Service */}
              <div>
                <label
                  htmlFor="booking-service"
                  className="block text-xs font-semibold uppercase tracking-wider text-zinc-300 mb-2"
                >
                  Escolha o Serviço *
                </label>
                <select
                  id="booking-service"
                  value={serviceId}
                  onChange={(e) => {
                    setServiceId(e.target.value);
                    onSelectService(e.target.value);
                    if (errors.serviceId)
                      setErrors((prev) => ({ ...prev, serviceId: undefined }));
                  }}
                  className="w-full px-4 py-3.5 bg-[#060606] border border-white/15 text-white text-sm focus:outline-none focus:border-white transition-colors"
                >
                  {services.map((s) => (
                    <option key={s.id} value={s.id} className="bg-[#0A0A0A] text-white">
                      {s.name} — {formatPriceBRL(s.price)} ({s.duration})
                    </option>
                  ))}
                </select>
                {errors.serviceId && (
                  <p role="alert" className="mt-1.5 text-xs text-red-400">
                    {errors.serviceId}
                  </p>
                )}
              </div>

              {/* Date & Time Row */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                <div>
                  <label
                    htmlFor="booking-date"
                    className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-zinc-300 mb-2"
                  >
                    <Calendar className="w-3.5 h-3.5 text-zinc-400" />
                    <span>Data *</span>
                  </label>
                  <input
                    id="booking-date"
                    type="date"
                    required
                    min={getTodayISO()}
                    value={date}
                    onChange={(e) => {
                      setDate(e.target.value);
                      if (errors.date)
                        setErrors((prev) => ({ ...prev, date: undefined }));
                    }}
                    className="w-full px-4 py-3.5 bg-[#060606] border border-white/15 text-white text-sm [color-scheme:dark] focus:outline-none focus:border-white transition-colors"
                  />
                  {errors.date && (
                    <p role="alert" className="mt-1.5 text-xs text-red-400">
                      {errors.date}
                    </p>
                  )}
                </div>

                <div>
                  <div className="flex items-center justify-between mb-2">
                    <label
                      htmlFor="booking-time-custom"
                      className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-zinc-300"
                    >
                      <Clock className="w-3.5 h-3.5 text-zinc-400" />
                      <span>Horário *</span>
                    </label>
                    <button
                      type="button"
                      onClick={() => {
                        setUseCustomTime((prev) => !prev);
                        setErrors((prev) => ({ ...prev, time: undefined }));
                      }}
                      className="text-xs text-zinc-400 hover:text-white underline"
                    >
                      {useCustomTime ? 'Escolher sugerido' : 'Outro horário'}
                    </button>
                  </div>

                  {useCustomTime ? (
                    <input
                      id="booking-time-custom"
                      type="time"
                      value={customTime}
                      onChange={(e) => {
                        setCustomTime(e.target.value);
                        if (errors.time)
                          setErrors((prev) => ({ ...prev, time: undefined }));
                      }}
                      className="w-full px-4 py-3.5 bg-[#060606] border border-white/15 text-white text-sm [color-scheme:dark] focus:outline-none focus:border-white transition-colors"
                    />
                  ) : (
                    <select
                      id="booking-time-custom"
                      value={time}
                      onChange={(e) => {
                        setTime(e.target.value);
                        if (errors.time)
                          setErrors((prev) => ({ ...prev, time: undefined }));
                      }}
                      className="w-full px-4 py-3.5 bg-[#060606] border border-white/15 text-white text-sm font-mono tabular-nums focus:outline-none focus:border-white transition-colors"
                    >
                      {TIME_SLOTS.map((slot) => (
                        <option key={slot} value={slot} className="bg-[#0A0A0A]">
                          {slot}
                        </option>
                      ))}
                    </select>
                  )}
                  {errors.time && (
                    <p role="alert" className="mt-1.5 text-xs text-red-400">
                      {errors.time}
                    </p>
                  )}
                </div>
              </div>

              {/* Quick clickable time chips */}
              {!useCustomTime && (
                <div>
                  <span className="block text-xs text-zinc-500 mb-2">
                    Seleção rápida de horários:
                  </span>
                  <div className="grid grid-cols-5 gap-2">
                    {TIME_SLOTS.map((slot) => {
                      const active = time === slot;
                      return (
                        <button
                          key={slot}
                          type="button"
                          onClick={() => {
                            setTime(slot);
                            if (errors.time)
                              setErrors((prev) => ({ ...prev, time: undefined }));
                          }}
                          className={`py-2 text-xs font-mono tabular-nums border transition-colors ${
                            active
                              ? 'bg-white text-black border-white font-semibold'
                              : 'bg-[#060606] text-zinc-300 border-white/10 hover:border-white/40'
                          }`}
                        >
                          {slot}
                        </button>
                      );
                    })}
                  </div>
                </div>
              )}

              {/* Notes */}
              <div>
                <label
                  htmlFor="booking-notes"
                  className="block text-xs font-semibold uppercase tracking-wider text-zinc-300 mb-2"
                >
                  Observações (Opcional)
                </label>
                <textarea
                  id="booking-notes"
                  rows={3}
                  value={notes}
                  onChange={(e) => setNotes(e.target.value)}
                  placeholder="Ex.: Preferência por mid fade na zero, ou detalhar estilo da barba."
                  className="w-full px-4 py-3 bg-[#060606] border border-white/15 text-white placeholder:text-zinc-600 text-sm focus:outline-none focus:border-white transition-colors resize-none"
                />
              </div>

              {/* Submit Button */}
              <button
                type="submit"
                className="w-full inline-flex items-center justify-center gap-3 py-4 px-6 bg-white text-black font-display text-base sm:text-lg font-bold tracking-[0.12em] uppercase hover:bg-zinc-200 transition-colors btn-shine btn-shine-dark focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-[#101010]"
              >
                <WhatsAppIcon className="w-5 h-5" />
                <span>CONFIRMAR PELO WHATSAPP</span>
              </button>

              <p className="text-xs text-center text-zinc-500">
                Você será redirecionado para o WhatsApp da barbearia para confirmar a disponibilidade do horário.
              </p>
            </form>

            {/* Post-submit preview & direct fallback link */}
            {submittedUrl && (
              <div
                role="status"
                className="mt-8 p-5 border border-white/25 bg-[#060606]"
              >
                <div className="flex items-start gap-3">
                  <CheckCircle2 className="w-5 h-5 text-white shrink-0 mt-0.5" />
                  <div className="flex-1">
                    <h4 className="font-display text-base uppercase tracking-wide text-white">
                      Solicitação pronta para envio no WhatsApp
                    </h4>
                    <p className="mt-1 text-xs text-zinc-400">
                      Aguarde a confirmação da barbearia pelo WhatsApp após enviar a mensagem. Se a janela não abriu automaticamente, clique abaixo:
                    </p>
                    <pre className="mt-3 p-3 bg-[#111111] border border-white/10 text-xs text-zinc-300 whitespace-pre-wrap font-sans leading-relaxed">
                      {submittedMessage}
                    </pre>
                    <a
                      href={submittedUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="mt-4 inline-flex items-center gap-2 px-5 py-2.5 text-xs font-semibold uppercase tracking-wider bg-white text-black hover:bg-zinc-200 transition-colors"
                    >
                      <WhatsAppIcon className="w-4 h-4" />
                      <span>Abrir conversa no WhatsApp</span>
                      <ExternalLink className="w-3.5 h-3.5" />
                    </a>
                  </div>
                </div>
              </div>
            )}
          </motion.div>
        </div>
      </div>
    </section>
  );
};
