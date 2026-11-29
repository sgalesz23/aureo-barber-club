import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { ArrowRight, Check, Info, Sparkles, X } from 'lucide-react';
import { PACKAGES, SERVICES, type PackageItem, type ServiceItem } from '../data/aureoData';

interface PackagesSectionProps {
  onBookService: (service: ServiceItem) => void;
}

const EASE_OUT = [0.23, 1, 0.32, 1] as const;

const PILL_TONES = {
  emerald: 'bg-[#34D399]/15 text-[#34D399] border-[#34D399]/25',
  terracotta: 'bg-[#E85D3F]/18 text-[#E85D3F] border-[#E85D3F]/30',
  sand: 'bg-[#F3E9D2]/15 text-[#F3E9D2] border-[#F3E9D2]/25',
};

export function PackagesSection({ onBookService }: PackagesSectionProps) {
  const [detailPkg, setDetailPkg] = useState<PackageItem | null>(null);

  useEffect(() => {
    if (!detailPkg) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setDetailPkg(null);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [detailPkg]);

  const handleBookPackage = (pkg: PackageItem) => {
    const matched = SERVICES.find((s) => s.id === pkg.serviceId) ?? SERVICES[0];
    setDetailPkg(null);
    onBookService(matched);
  };

  return (
    <section
      id="paquetes"
      className="relative z-10 border-t border-[#F3E9D2]/10 bg-[#0E2019]/75 px-4 py-24 sm:px-8 sm:py-32"
    >
      <div className="mx-auto max-w-7xl">
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.55, ease: EASE_OUT }}
          className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end"
        >
          <div className="max-w-2xl">
            <h2 className="font-serif text-3xl font-light tracking-[-0.02em] text-[#FAF8F5] sm:text-5xl">
              Paquetes pensados{' '}
              <span className="italic font-normal text-[#E85D3F]">para cada ocasión</span>
            </h2>
          </div>
          <p className="max-w-md text-sm leading-relaxed text-[#9DB2A8]">
            Desde un mantenimiento ejecutivo hasta nuestra experiencia VIP de noventa minutos con
            vapor de ozono.
          </p>
        </motion.div>

        {/* 4-column Package Grid inspired by Paulina Mar */}
        <div className="mt-12 grid gap-6 md:grid-cols-2 xl:grid-cols-4">
          {PACKAGES.map((pkg, idx) => (
            <motion.article
              key={pkg.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.5, delay: idx * 0.06, ease: EASE_OUT }}
              className="group flex flex-col overflow-hidden rounded-[2rem] border border-[#F3E9D2]/12 bg-[#13261F]/90 shadow-[0_20px_50px_-28px_rgba(0,0,0,0.65)] transition-colors duration-300 hover:border-[#E85D3F]/45"
            >
              {/* Top-bleed photo with top-left pill */}
              <div className="relative aspect-[4/3] overflow-hidden bg-[#0B1914]">
                <img
                  src={pkg.image}
                  alt={pkg.title}
                  loading="lazy"
                  className="zoom-img h-full w-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#13261F] via-transparent to-transparent" />
                <span className="absolute top-3.5 left-3.5 rounded-full border border-[#F3E9D2]/25 bg-[#0B1914]/75 px-3 py-1 text-[10px] font-semibold tracking-[0.18em] text-[#F3E9D2] uppercase backdrop-blur-md">
                  {pkg.tag}
                </span>
              </div>

              <div className="flex flex-1 flex-col justify-between p-6">
                <div>
                  <h3 className="font-serif text-2xl font-medium text-[#FAF8F5]">{pkg.title}</h3>
                  <p className="mt-2 text-xs leading-relaxed text-[#9DB2A8]">{pkg.subtitle}</p>

                  <div className="mt-4 flex flex-wrap gap-1.5">
                    {pkg.pills.map((pill) => (
                      <span
                        key={pill.label}
                        className={`rounded-full border px-2.5 py-0.5 text-[11px] font-semibold ${PILL_TONES[pill.tone]}`}
                      >
                        {pill.label}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="mt-6 border-t border-[#F3E9D2]/10 pt-5">
                  <div className="flex items-baseline justify-between">
                    <span className="text-[11px] font-medium tracking-wider text-[#9DB2A8] uppercase">
                      Por sesión
                    </span>
                    <span className="font-serif text-3xl font-semibold text-[#F3E9D2] tabular-nums">
                      ${pkg.price}
                    </span>
                  </div>

                  <div className="mt-4 space-y-2">
                    <button
                      type="button"
                      onClick={() => handleBookPackage(pkg)}
                      className="btn-press btn-terracotta flex w-full cursor-pointer items-center justify-center gap-2 rounded-full px-4 py-3 text-xs font-semibold text-[#FAF8F5]"
                    >
                      <span>Reservar este paquete</span>
                      <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                    </button>

                    <button
                      type="button"
                      onClick={() => setDetailPkg(pkg)}
                      className="btn-press flex w-full cursor-pointer items-center justify-center gap-1.5 rounded-full border border-[#F3E9D2]/18 bg-transparent px-4 py-2.5 text-xs font-medium text-[#F3E9D2] hover:border-[#F3E9D2]/45 hover:bg-[#0B1914]/50"
                    >
                      <Info className="h-3.5 w-3.5 text-[#E85D3F]" aria-hidden="true" />
                      <span>Ver detalles</span>
                    </button>
                  </div>
                </div>
              </div>
            </motion.article>
          ))}
        </div>
      </div>

      {/* Package Detail Sheet / Modal */}
      <AnimatePresence>
        {detailPkg && (
          <div
            role="dialog"
            aria-modal="true"
            aria-labelledby="detail-pkg-title"
            className="fixed inset-0 z-50 flex items-center justify-center p-4"
          >
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.2 }}
              onClick={() => setDetailPkg(null)}
              className="fixed inset-0 bg-[#050C09]/82 backdrop-blur-md"
            />

            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 12 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.96, y: 8 }}
              transition={{ duration: 0.26, ease: EASE_OUT }}
              className="relative z-10 flex max-h-[88dvh] w-full max-w-2xl flex-col overflow-hidden rounded-[2rem] border border-[#F3E9D2]/18 bg-[#13261F] shadow-2xl"
            >
              <button
                type="button"
                onClick={() => setDetailPkg(null)}
                aria-label="Cerrar detalles del paquete"
                className="btn-press absolute top-4 right-4 z-20 inline-flex h-9 w-9 cursor-pointer items-center justify-center rounded-full border border-[#F3E9D2]/20 bg-[#0B1914]/80 text-[#FAF8F5] backdrop-blur-md hover:border-[#E85D3F]"
              >
                <X className="h-4 w-4" />
              </button>

              <div className="aspect-[16/8] w-full shrink-0 overflow-hidden bg-[#0B1914]">
                <img
                  src={detailPkg.image}
                  alt={detailPkg.title}
                  className="h-full w-full object-cover"
                />
              </div>

              <div className="flex-1 overflow-y-auto p-6 sm:p-8">
                <div className="flex flex-wrap items-baseline justify-between gap-3">
                  <div>
                    <span className="text-[11px] font-semibold tracking-[0.2em] text-[#E85D3F] uppercase">
                      {detailPkg.tag} · {detailPkg.duration}
                    </span>
                    <h3
                      id="detail-pkg-title"
                      className="mt-1 font-serif text-3xl font-semibold text-[#FAF8F5]"
                    >
                      {detailPkg.title}
                    </h3>
                  </div>
                  <span className="font-serif text-3xl font-semibold text-[#F3E9D2] tabular-nums">
                    ${detailPkg.price}
                  </span>
                </div>

                <p className="mt-3 text-sm leading-relaxed text-[#9DB2A8]">{detailPkg.subtitle}</p>

                <div className="mt-6 space-y-5 border-t border-[#F3E9D2]/12 pt-5">
                  <div>
                    <h4 className="text-xs font-semibold tracking-wider text-[#F3E9D2] uppercase">
                      Qué incluye este paquete
                    </h4>
                    <ul className="mt-3 space-y-2">
                      {detailPkg.details.incluye.map((line) => (
                        <li key={line} className="flex items-start gap-2.5 text-sm text-[#FAF8F5]">
                          <Check className="mt-0.5 h-4 w-4 shrink-0 text-[#E85D3F]" aria-hidden="true" />
                          <span>{line}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div>
                    <h4 className="text-xs font-semibold tracking-wider text-[#F3E9D2] uppercase">
                      Detalles y preparación
                    </h4>
                    <ul className="mt-2.5 space-y-1.5 text-xs text-[#9DB2A8]">
                      {detailPkg.details.preparacion.map((line) => (
                        <li key={line}>• {line}</li>
                      ))}
                    </ul>
                  </div>

                  <div className="rounded-2xl border border-[#F3E9D2]/12 bg-[#0B1914]/60 p-4 text-xs text-[#9DB2A8]">
                    <span className="font-semibold text-[#F3E9D2]">Recomendado para: </span>
                    {detailPkg.details.idealPara}
                  </div>
                </div>
              </div>

              <div className="flex items-center justify-between border-t border-[#F3E9D2]/12 bg-[#0B1914]/80 px-6 py-4">
                <span className="inline-flex items-center gap-1.5 text-xs text-[#9DB2A8]">
                  <Sparkles className="h-3.5 w-3.5 text-[#E85D3F]" aria-hidden="true" />
                  Agenda inmediata en línea
                </span>
                <button
                  type="button"
                  onClick={() => handleBookPackage(detailPkg)}
                  className="btn-press btn-terracotta cursor-pointer rounded-full px-6 py-3 text-xs font-semibold text-[#FAF8F5]"
                >
                  Reservar este paquete →
                </button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </section>
  );
}
