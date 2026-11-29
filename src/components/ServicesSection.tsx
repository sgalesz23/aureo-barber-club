import { useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { Check, Clock, Flame, Plus, Sparkles } from 'lucide-react';
import { SERVICES, SERVICE_TABS, type ServiceCategory, type ServiceItem } from '../data/aureoData';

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
      className="relative z-10 border-t border-[#F3E9D2]/10 px-4 py-24 sm:px-8 sm:py-32"
    >
      <div className="mx-auto max-w-6xl">
        {/* Centered Header + Pill Bar Switcher (inspired by Paulina Mar's #menu) */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.55, ease: EASE_OUT }}
          className="text-center"
        >
          <h2 className="font-serif text-3xl font-light tracking-[-0.02em] text-[#FAF8F5] sm:text-5xl">
            Nuestra Carta de Servicios
          </h2>
          <p className="mx-auto mt-4 max-w-xl text-sm leading-relaxed text-[#9DB2A8] sm:text-base">
            Elige una categoría y presiona <strong className="text-[#F3E9D2]">+</strong> para
            preparar tu cita con ese servicio al instante.
          </p>

          <div
            role="tablist"
            aria-label="Filtrar servicios por categoría"
            className="mt-8 inline-flex flex-wrap justify-center gap-1.5 rounded-full border border-[#F3E9D2]/15 bg-[#13261F]/90 p-1.5 shadow-lg backdrop-blur-md"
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
                    isActive ? 'text-[#FAF8F5]' : 'text-[#9DB2A8] hover:text-[#F3E9D2]'
                  }`}
                >
                  {isActive && (
                    <motion.span
                      layoutId="menu-tab-pill"
                      transition={{ type: 'spring', duration: 0.38, bounce: 0.16 }}
                      className="absolute inset-0 rounded-full bg-[#E85D3F]"
                    />
                  )}
                  <span className="relative z-10">{tab.label}</span>
                </button>
              );
            })}
          </div>
        </motion.div>

        {/* 2-Column Editorial Menu Grid with hairline dividers */}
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
                  className="group flex items-start justify-between gap-4 border-b border-[#F3E9D2]/12 py-6 transition-colors hover:border-[#E85D3F]/45"
                >
                  <div className="flex-1">
                    <div className="flex flex-wrap items-center gap-2.5">
                      <h3 className="font-serif text-xl font-medium text-[#FAF8F5] transition-colors group-hover:text-[#F3E9D2]">
                        {service.name}
                      </h3>
                      {service.badge && (
                        <span className="inline-flex items-center gap-1 rounded-full bg-[#E85D3F]/18 px-2.5 py-0.5 text-[10px] font-semibold tracking-wider text-[#E85D3F] uppercase">
                          <Flame className="h-3 w-3" aria-hidden="true" />
                          {service.badge}
                        </span>
                      )}
                    </div>

                    <p className="mt-1.5 text-sm leading-relaxed text-[#9DB2A8]">
                      {service.description}
                    </p>

                    <div className="mt-2.5 flex flex-wrap items-center gap-3 text-xs text-[#F3E9D2]/80">
                      <span className="inline-flex items-center gap-1 tabular-nums">
                        <Clock className="h-3.5 w-3.5 text-[#E85D3F]" aria-hidden="true" />
                        {service.duration}
                      </span>
                      <span>·</span>
                      <span>{service.includes.join(' · ')}</span>
                    </div>
                  </div>

                  <div className="flex shrink-0 flex-col items-end gap-2.5">
                    <span className="font-serif text-2xl font-semibold text-[#E85D3F] tabular-nums">
                      ${service.price}
                    </span>

                    <button
                      type="button"
                      onClick={() => {
                        setSelectedTrayService(service);
                        onBookService(service);
                      }}
                      aria-label={`Seleccionar y reservar ${service.name}`}
                      className={`btn-press inline-flex h-10 w-10 cursor-pointer items-center justify-center rounded-full border transition-colors ${
                        isTraySelected
                          ? 'border-[#E85D3F] bg-[#E85D3F] text-[#FAF8F5]'
                          : 'border-[#F3E9D2]/20 bg-[#13261F] text-[#F3E9D2] hover:border-[#E85D3F] hover:bg-[#E85D3F] hover:text-[#FAF8F5]'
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

      {/* Floating Selection Tray (inspired by #tray bottom-left) */}
      <AnimatePresence>
        {selectedTrayService && (
          <motion.div
            initial={{ opacity: 0, y: 18, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 18, scale: 0.96 }}
            transition={{ duration: 0.25, ease: EASE_OUT }}
            className="fixed bottom-5 left-5 z-40 hidden items-center gap-3 rounded-full border border-[#F3E9D2]/20 bg-[#13261F]/95 px-4 py-2.5 shadow-2xl backdrop-blur-xl sm:inline-flex"
          >
            <span className="flex h-7 w-7 items-center justify-center rounded-full bg-[#E85D3F] text-xs font-bold text-[#FAF8F5]">
              1
            </span>
            <div className="text-xs">
              <span className="font-semibold text-[#FAF8F5]">{selectedTrayService.name}</span>
              <span className="ml-2 font-semibold text-[#F3E9D2] tabular-nums">
                ${selectedTrayService.price}
              </span>
            </div>
            <button
              type="button"
              onClick={() => onBookService(selectedTrayService)}
              className="btn-press inline-flex cursor-pointer items-center gap-1 rounded-full bg-[#E85D3F] px-3 py-1.5 text-[11px] font-semibold text-[#FAF8F5] hover:bg-[#F47458]"
            >
              <Sparkles className="h-3 w-3" aria-hidden="true" />
              <span>Agendar</span>
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
