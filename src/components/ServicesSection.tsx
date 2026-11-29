import { useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { ArrowUpRight, Clock } from 'lucide-react';
import { SERVICES, SERVICE_TABS, type ServiceCategory, type ServiceItem } from '../data/aureoData';

interface ServicesSectionProps {
  onBookService: (service: ServiceItem) => void;
}

const EASE_OUT = [0.23, 1, 0.32, 1] as const;

export function ServicesSection({ onBookService }: ServicesSectionProps) {
  const [activeTab, setActiveTab] = useState<'todos' | ServiceCategory>('todos');

  const filteredServices =
    activeTab === 'todos' ? SERVICES : SERVICES.filter((s) => s.category === activeTab);

  return (
    <section
      id="servicios"
      className="relative border-t border-white/8 bg-[#141414] px-6 py-24 sm:py-32"
    >
      <div className="mx-auto max-w-5xl">
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.55, ease: EASE_OUT }}
          className="flex flex-col justify-between gap-8 md:flex-row md:items-end"
        >
          <div>
            <h2 className="font-serif text-3xl font-semibold tracking-[-0.02em] text-[#F5F5F7] sm:text-5xl">
              Carta de Servicios
            </h2>
            <p className="mt-4 max-w-xl text-base leading-relaxed text-[#8E8E93]">
              Cada sesión incluye diagnóstico personalizado, productos botánicos de acabado y
              asesoría de mantenimiento.
            </p>
          </div>

          {/* Interactive category tabs */}
          <div
            role="tablist"
            aria-label="Categorías de servicios"
            className="inline-flex flex-wrap gap-1.5 rounded-full border border-white/8 bg-[#0A0A0A] p-1.5"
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
                  className={`relative cursor-pointer rounded-full px-4 py-2 text-xs font-medium transition-colors duration-200 sm:text-sm ${
                    isActive ? 'text-[#0A0A0A]' : 'text-[#8E8E93] hover:text-[#F5F5F7]'
                  }`}
                >
                  {isActive && (
                    <motion.span
                      layoutId="service-tab-pill"
                      transition={{ type: 'spring', duration: 0.38, bounce: 0.15 }}
                      className="absolute inset-0 rounded-full bg-[#C6A87C]"
                    />
                  )}
                  <span className="relative z-10">{tab.label}</span>
                </button>
              );
            })}
          </div>
        </motion.div>

        {/* Editorial menu list */}
        <div className="mt-14 divide-y divide-white/8 border-y border-white/8">
          <AnimatePresence mode="popLayout" initial={false}>
            {filteredServices.map((service) => (
              <motion.article
                key={service.id}
                layout
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.28, ease: EASE_OUT }}
                className="group relative -mx-4 rounded-xl px-4 py-7 transition-colors duration-200 hover:bg-white/[0.025] sm:-mx-6 sm:px-6"
              >
                <div className="flex flex-col gap-3 sm:flex-row sm:items-baseline sm:justify-between sm:gap-4">
                  <div className="flex items-baseline gap-3">
                    <h3 className="font-serif text-xl font-medium text-[#F5F5F7] transition-colors duration-200 group-hover:text-[#C6A87C] sm:text-2xl">
                      {service.name}
                    </h3>
                    <span className="inline-flex items-center gap-1 text-xs font-medium text-[#8E8E93] tabular-nums">
                      <Clock className="h-3.5 w-3.5 text-[#C6A87C]/80" aria-hidden="true" />
                      {service.duration}
                    </span>
                  </div>

                  {/* Dotted editorial leader line */}
                  <div
                    aria-hidden="true"
                    className="hidden flex-1 border-b border-dotted border-white/18 transition-colors duration-200 group-hover:border-[#C6A87C]/45 sm:block"
                  />

                  <div className="flex items-center justify-between gap-4 sm:justify-end">
                    <span className="font-serif text-2xl font-semibold text-[#C6A87C] tabular-nums">
                      ${service.price}
                    </span>
                    <button
                      type="button"
                      onClick={() => onBookService(service)}
                      aria-label={`Reservar ${service.name}`}
                      className="btn-press inline-flex cursor-pointer items-center gap-1.5 rounded-full border border-white/12 bg-[#1C1C1E] px-4 py-1.5 text-xs font-medium text-[#F5F5F7] transition-colors duration-200 hover:border-[#C6A87C] hover:bg-[#C6A87C] hover:text-[#0A0A0A]"
                    >
                      <span>Reservar</span>
                      <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                    </button>
                  </div>
                </div>

                <p className="mt-2.5 max-w-2xl text-sm leading-relaxed text-[#8E8E93]">
                  {service.description}
                </p>
              </motion.article>
            ))}
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}
