import { useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { ArrowUpRight, Check, Clock, Flame, Scissors } from 'lucide-react';
import { SERVICES, SERVICE_TABS, type ServiceCategory, type ServiceItem } from '../data/aureoData';
import { SpotlightCard } from './SpotlightCard';

interface ServicesSectionProps {
  onBookService: (service: ServiceItem) => void;
}

const EASE_OUT = [0.23, 1, 0.32, 1] as const;

export function ServicesSection({ onBookService }: ServicesSectionProps) {
  const [activeTab, setActiveTab] = useState<'todos' | ServiceCategory>('todos');
  const [previewService, setPreviewService] = useState<ServiceItem>(SERVICES[0]);

  const filteredServices =
    activeTab === 'todos' ? SERVICES : SERVICES.filter((s) => s.category === activeTab);

  const handleTabChange = (tabId: 'todos' | ServiceCategory) => {
    setActiveTab(tabId);
    const nextList = tabId === 'todos' ? SERVICES : SERVICES.filter((s) => s.category === tabId);
    if (nextList.length > 0 && !nextList.some((s) => s.id === previewService.id)) {
      setPreviewService(nextList[0]);
    }
  };

  return (
    <section id="servicios" className="relative z-10 px-6 py-24 sm:py-32">
      <div className="mx-auto max-w-6xl">
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.55, ease: EASE_OUT }}
          className="flex flex-col justify-between gap-8 lg:flex-row lg:items-end"
        >
          <div>
            <h2 className="font-serif text-3xl font-semibold tracking-[-0.02em] text-[#FAF8F5] sm:text-5xl">
              Carta de Servicios
            </h2>
            <p className="mt-4 max-w-xl text-base leading-relaxed text-[#9DB2A8]">
              Explora cada ritual. Pasa el cursor o selecciona cualquier servicio para ver su
              detalle y añadirlo directamente a tu reserva.
            </p>
          </div>

          {/* Animated layoutId sliding pill filter tabs */}
          <div
            role="tablist"
            aria-label="Filtrar servicios por categoría"
            className="inline-flex flex-wrap gap-1.5 rounded-full border border-[#F3E9D2]/12 bg-[#13261F]/80 p-1.5 backdrop-blur-md"
          >
            {SERVICE_TABS.map((tab) => {
              const isActive = activeTab === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => handleTabChange(tab.id)}
                  className={`relative cursor-pointer rounded-full px-4 py-2 text-xs font-semibold transition-colors duration-200 sm:text-sm ${
                    isActive ? 'text-[#FAF8F5]' : 'text-[#9DB2A8] hover:text-[#F3E9D2]'
                  }`}
                >
                  {isActive && (
                    <motion.span
                      layoutId="service-tab-pill"
                      transition={{ type: 'spring', duration: 0.4, bounce: 0.16 }}
                      className="absolute inset-0 rounded-full bg-[#E85D3F] shadow-[0_6px_20px_rgba(232,93,63,0.35)]"
                    />
                  )}
                  <span className="relative z-10">{tab.label}</span>
                </button>
              );
            })}
          </div>
        </motion.div>

        <div className="mt-14 grid gap-8 lg:grid-cols-12">
          {/* Interactive Services List */}
          <div className="space-y-3.5 lg:col-span-7">
            <AnimatePresence mode="popLayout" initial={false}>
              {filteredServices.map((service) => {
                const isSelected = previewService.id === service.id;
                return (
                  <motion.div
                    key={service.id}
                    layout
                    initial={{ opacity: 0, y: 12 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -8 }}
                    transition={{ duration: 0.28, ease: EASE_OUT }}
                  >
                    <SpotlightCard
                      className={`transition-all duration-200 ${
                        isSelected
                          ? 'border-[#E85D3F]/65 shadow-[0_12px_36px_rgba(232,93,63,0.12)]'
                          : ''
                      }`}
                    >
                      <div
                        onMouseEnter={() => setPreviewService(service)}
                        onClick={() => setPreviewService(service)}
                        className="cursor-pointer p-5 sm:p-6"
                      >
                        <div className="flex flex-wrap items-start justify-between gap-3">
                          <div className="space-y-1.5">
                            <div className="flex flex-wrap items-center gap-2.5">
                              <h3 className="font-serif text-xl font-medium text-[#FAF8F5] sm:text-2xl">
                                {service.name}
                              </h3>
                              {service.badge && (
                                <span className="inline-flex items-center gap-1 rounded-full bg-[#E85D3F]/18 px-2.5 py-0.5 text-[11px] font-semibold text-[#E85D3F]">
                                  <Flame className="h-3 w-3" aria-hidden="true" />
                                  {service.badge}
                                </span>
                              )}
                            </div>
                            <p className="text-sm leading-relaxed text-[#9DB2A8]">
                              {service.description}
                            </p>
                          </div>

                          <div className="flex items-center gap-3 self-end sm:self-start">
                            <span className="inline-flex items-center gap-1 rounded-full border border-[#F3E9D2]/12 bg-[#0B1914]/60 px-2.5 py-1 text-xs font-medium text-[#F3E9D2] tabular-nums">
                              <Clock className="h-3 w-3 text-[#E85D3F]" aria-hidden="true" />
                              {service.duration}
                            </span>
                            <span className="font-serif text-2xl font-semibold text-[#F3E9D2] tabular-nums">
                              ${service.price}
                            </span>
                          </div>
                        </div>

                        <div className="mt-4 flex items-center justify-between border-t border-[#F3E9D2]/10 pt-3.5">
                          <span className="text-xs font-medium text-[#9DB2A8]">
                            {service.categoryLabel}
                          </span>
                          <button
                            type="button"
                            onClick={(e) => {
                              e.stopPropagation();
                              onBookService(service);
                            }}
                            className="group btn-press inline-flex cursor-pointer items-center gap-1.5 rounded-full bg-[#E85D3F]/15 px-4 py-1.5 text-xs font-semibold text-[#FAF8F5] hover:bg-[#E85D3F]"
                          >
                            <span>Reservar ahora</span>
                            <ArrowUpRight
                              className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                              aria-hidden="true"
                            />
                          </button>
                        </div>
                      </div>
                    </SpotlightCard>
                  </motion.div>
                );
              })}
            </AnimatePresence>
          </div>

          {/* Live Interactive Service Preview Panel */}
          <div className="lg:col-span-5">
            <div className="lg:sticky lg:top-28">
              <SpotlightCard className="border-[#F3E9D2]/18 p-7 sm:p-8">
                <AnimatePresence mode="wait">
                  <motion.div
                    key={previewService.id}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -8 }}
                    transition={{ duration: 0.24, ease: EASE_OUT }}
                  >
                    <div className="flex items-center justify-between">
                      <span className="inline-flex items-center gap-1.5 rounded-full border border-[#F3E9D2]/15 bg-[#0B1914]/70 px-3 py-1 text-xs font-medium text-[#F3E9D2]">
                        <Scissors className="h-3.5 w-3.5 text-[#E85D3F]" aria-hidden="true" />
                        <span>Vista Previa del Ritual</span>
                      </span>
                      <span className="text-xs font-medium text-[#9DB2A8] tabular-nums">
                        {previewService.duration}
                      </span>
                    </div>

                    <h3 className="mt-6 font-serif text-3xl font-semibold text-[#FAF8F5]">
                      {previewService.name}
                    </h3>

                    <p className="mt-3 text-sm leading-relaxed text-[#9DB2A8]">
                      {previewService.description}
                    </p>

                    <div className="mt-6 space-y-3 border-t border-[#F3E9D2]/12 pt-5">
                      <p className="text-xs font-semibold tracking-[0.16em] text-[#F3E9D2] uppercase">
                        Incluye en tu sesión
                      </p>
                      <ul className="space-y-2.5">
                        {previewService.includes.map((item) => (
                          <li key={item} className="flex items-center gap-2.5 text-sm text-[#FAF8F5]">
                            <span className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-[#E85D3F]/20 text-[#E85D3F]">
                              <Check className="h-3 w-3" aria-hidden="true" />
                            </span>
                            <span>{item}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    <div className="mt-8 flex items-center justify-between border-t border-[#F3E9D2]/12 pt-6">
                      <div>
                        <span className="block text-xs text-[#9DB2A8]">Inversión del ritual</span>
                        <span className="font-serif text-3xl font-semibold text-[#F3E9D2] tabular-nums">
                          ${previewService.price}
                        </span>
                      </div>

                      <button
                        type="button"
                        onClick={() => onBookService(previewService)}
                        className="group btn-press terracotta-glow inline-flex cursor-pointer items-center gap-2 rounded-full bg-[#E85D3F] px-6 py-3.5 text-sm font-semibold text-[#FAF8F5] hover:bg-[#F47458]"
                      >
                        <span>Elegir este Ritual</span>
                        <ArrowUpRight
                          className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                          aria-hidden="true"
                        />
                      </button>
                    </div>
                  </motion.div>
                </AnimatePresence>
              </SpotlightCard>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
