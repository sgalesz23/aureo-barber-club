import { useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { Check, Clock, Flame, Plus, Sparkles } from 'lucide-react';
import { SERVICES, SERVICE_TABS, type ServiceCategory, type ServiceItem } from '../data/grStudiosData';

interface ServicesSectionProps {
  onBookService: (service: ServiceItem) => void;
}

const EASE_OUT = [0.23, 1, 0.32, 1] as const;

export function ServicesSection({ onBookService }: ServicesSectionProps) {
  const [activeTab, setActiveTab] = useState<'todos' | ServiceCategory>('todos');
  const [selectedTrayService, setSelectedTrayService] = useState<ServiceItem | null>(null);

  const filteredServices =
    activeTab === 'todos' ? SERVICES : SERVICES.filter((s) => s.category === activeTab);

  return (
    <section
      id="servicios"
      className="relative z-10 border-t border-white/10 px-4 py-24 sm:px-8 sm:py-32"
    >
      <div className="mx-auto max-w-6xl">
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.55, ease: EASE_OUT }}
          className="text-center"
        >
          <h2 className="font-serif text-3xl font-semibold tracking-[-0.02em] text-[#FFFFFF] sm:text-5xl">
            Carta de Servicios
          </h2>
          <p className="mx-auto mt-4 max-w-xl text-sm leading-relaxed text-[#A1A1AA] sm:text-base">
            Filtra por categoría y presiona <strong className="text-[#D4AF37]">+</strong> para
            preseleccionar tu servicio e ir directo al calendario.
          </p>

          <div
            role="tablist"
            aria-label="Filtrar servicios por categoría"
            className="mt-8 inline-flex flex-wrap justify-center gap-1.5 rounded-full border border-white/15 bg-[#121214]/95 p-1.5 shadow-lg backdrop-blur-md"
          >
            {SERVICE_TABS.map((tab) => {
              const isActive = activeTab === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => setActiveTab(tab.id)}
                  className={`relative cursor-pointer rounded-full px-5 py-2.5 text-xs font-semibold transition-colors sm:text-sm ${
                    isActive ? 'text-[#070707]' : 'text-[#A1A1AA] hover:text-[#FFFFFF]'
                  }`}
                >
                  {isActive && (
                    <motion.span
                      layoutId="menu-tab-pill"
                      transition={{ type: 'spring', duration: 0.38, bounce: 0.16 }}
                      className="absolute inset-0 rounded-full bg-[#D4AF37]"
                    />
                  )}
                  <span className="relative z-10">{tab.label}</span>
                </button>
              );
            })}
          </div>
        </motion.div>

        <div className="mt-14 grid gap-x-14 gap-y-2 md:grid-cols-2">
          <AnimatePresence mode="popLayout" initial={false}>
            {filteredServices.map((service) => {
              const isTraySelected = selectedTrayService?.id === service.id;
              return (
                <motion.article
                  key={service.id}
                  layout
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -8 }}
                  transition={{ duration: 0.26, ease: EASE_OUT }}
                  className="group flex items-start justify-between gap-4 border-b border-white/10 py-6 transition-colors hover:border-[#D4AF37]/50"
                >
                  <div className="flex-1">
                    <div className="flex flex-wrap items-center gap-2.5">
                      <h3 className="font-serif text-xl font-semibold text-[#FFFFFF] transition-colors group-hover:text-[#D4AF37]">
                        {service.name}
                      </h3>
                      {service.badge && (
                        <span className="inline-flex items-center gap-1 rounded-full border border-[#D4AF37]/30 bg-[#D4AF37]/12 px-2.5 py-0.5 font-mono text-[10px] font-semibold tracking-wider text-[#D4AF37] uppercase">
                          <Flame className="h-3 w-3" aria-hidden="true" />
                          {service.badge}
                        </span>
                      )}
                    </div>

                    <p className="mt-1.5 text-sm leading-relaxed text-[#A1A1AA]">
                      {service.description}
                    </p>

                    <div className="mt-2.5 flex flex-wrap items-center gap-3 text-xs text-[#E4E4E7]">
                      <span className="inline-flex items-center gap-1 font-mono tabular-nums">
                        <Clock className="h-3.5 w-3.5 text-[#D4AF37]" aria-hidden="true" />
                        {service.duration}
                      </span>
                      <span>·</span>
                      <span>{service.includes.join(' · ')}</span>
                    </div>
                  </div>

                  <div className="flex shrink-0 flex-col items-end gap-2.5">
                    <span className="font-serif text-2xl font-bold text-[#D4AF37] tabular-nums">
                      ${service.price}
                    </span>

                    <button
                      type="button"
                      onClick={() => {
                        setSelectedTrayService(service);
                        onBookService(service);
                      }}
                      aria-label={`Seleccionar y agendar ${service.name}`}
                      className={`btn-press inline-flex h-10 w-10 cursor-pointer items-center justify-center rounded-full border transition-colors ${
                        isTraySelected
                          ? 'border-[#D4AF37] bg-[#D4AF37] text-[#070707]'
                          : 'border-white/20 bg-[#121214] text-[#FFFFFF] hover:border-[#D4AF37] hover:bg-[#D4AF37] hover:text-[#070707]'
                      }`}
                    >
                      {isTraySelected ? (
                        <Check className="h-4 w-4" aria-hidden="true" />
                      ) : (
                        <Plus className="h-4 w-4" aria-hidden="true" />
                      )}
                    </button>
                  </div>
                </motion.article>
              );
            })}
          </AnimatePresence>
        </div>
      </div>

      <AnimatePresence>
        {selectedTrayService && (
          <motion.div
            initial={{ opacity: 0, y: 18, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 18, scale: 0.96 }}
            transition={{ duration: 0.25, ease: EASE_OUT }}
            className="fixed bottom-5 left-5 z-40 hidden items-center gap-3 rounded-full border border-[#D4AF37]/40 bg-[#121214]/95 px-4 py-2.5 shadow-2xl backdrop-blur-xl sm:inline-flex"
          >
            <span className="flex h-7 w-7 items-center justify-center rounded-full bg-[#D4AF37] text-xs font-bold text-[#070707]">
              1
            </span>
            <div className="text-xs">
              <span className="font-semibold text-[#FFFFFF]">{selectedTrayService.name}</span>
              <span className="ml-2 font-mono font-semibold text-[#D4AF37] tabular-nums">
                ${selectedTrayService.price}
              </span>
            </div>
            <button
              type="button"
              onClick={() => onBookService(selectedTrayService)}
              className="btn-press inline-flex cursor-pointer items-center gap-1 rounded-full bg-[#D4AF37] px-3 py-1.5 text-[11px] font-bold text-[#070707]"
            >
              <Sparkles className="h-3 w-3" aria-hidden="true" />
              <span>Ir al Calendario</span>
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
