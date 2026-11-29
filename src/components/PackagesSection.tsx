import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { ArrowRight, Check, Info, Sparkles, X } from 'lucide-react';
import { PACKAGES, SERVICES, type PackageItem, type ServiceItem } from '../data/grStudiosData';

interface PackagesSectionProps {
  onBookService: (service: ServiceItem) => void;
}

const EASE_OUT = [0.23, 1, 0.32, 1] as const;

const PILL_TONES = {
  cyan: 'bg-[#00E5FF]/14 text-[#00E5FF] border-[#00E5FF]/30',
  plasma: 'bg-[#7C5CFF]/18 text-[#C4B5FD] border-[#7C5CFF]/35',
  emerald: 'bg-[#10B981]/15 text-[#34D399] border-[#10B981]/30',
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
      className="relative z-10 border-t border-white/10 bg-[#080D16]/85 px-4 py-24 sm:px-8 sm:py-32"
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
            <h2 className="font-serif text-3xl font-semibold tracking-[-0.02em] text-[#F8FAFC] sm:text-5xl">
              Paquetes diseñados{' '}
              <span className="italic text-[#00E5FF]">para tu estilo</span>
            </h2>
          </div>
          <p className="max-w-md text-sm leading-relaxed text-[#94A3B8]">
            Desde un fade de precisión en 40 minutos hasta la Experiencia GR VIP con vapor de
            ozono y mascarilla facial.
          </p>
        </motion.div>

        <div className="mt-12 grid gap-6 md:grid-cols-2 xl:grid-cols-4">
          {PACKAGES.map((pkg, idx) => (
            <motion.article
              key={pkg.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.5, delay: idx * 0.06, ease: EASE_OUT }}
              className="group flex flex-col overflow-hidden rounded-[2rem] border border-white/12 bg-[#0C121D]/90 shadow-[0_20px_50px_-28px_rgba(0,0,0,0.75)] transition-colors duration-300 hover:border-[#00E5FF]/50"
            >
              <div className="relative aspect-[4/3] overflow-hidden bg-[#05080E]">
                <img
                  src={pkg.image}
                  alt={pkg.title}
                  loading="lazy"
                  className="zoom-img h-full w-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#0C121D] via-transparent to-transparent" />
                <span className="absolute top-3.5 left-3.5 rounded-full border border-white/20 bg-[#05080E]/80 px-3 py-1 font-mono text-[10px] font-semibold tracking-[0.18em] text-[#00E5FF] uppercase backdrop-blur-md">
                  {pkg.tag}
                </span>
              </div>

              <div className="flex flex-1 flex-col justify-between p-6">
                <div>
                  <h3 className="font-serif text-2xl font-semibold text-[#F8FAFC]">{pkg.title}</h3>
                  <p className="mt-2 text-xs leading-relaxed text-[#94A3B8]">{pkg.subtitle}</p>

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

                <div className="mt-6 border-t border-white/10 pt-5">
                  <div className="flex items-baseline justify-between">
                    <span className="font-mono text-[10px] font-medium tracking-wider text-[#94A3B8] uppercase">
                      Por sesión
                    </span>
                    <span className="font-serif text-3xl font-bold text-[#F8FAFC] tabular-nums">
                      ${pkg.price}
                    </span>
                  </div>

                  <div className="mt-4 space-y-2">
                    <button
                      type="button"
                      onClick={() => handleBookPackage(pkg)}
                      className="btn-press btn-cyber flex w-full cursor-pointer items-center justify-center gap-2 rounded-full px-4 py-3 text-xs font-bold text-[#05080E]"
                    >
                      <span>Agendar este paquete</span>
                      <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                    </button>

                    <button
                      type="button"
                      onClick={() => setDetailPkg(pkg)}
                      className="btn-press flex w-full cursor-pointer items-center justify-center gap-1.5 rounded-full border border-white/15 bg-transparent px-4 py-2.5 text-xs font-medium text-[#CBD5E1] hover:border-[#00E5FF]/50 hover:text-[#F8FAFC]"
                    >
                      <Info className="h-3.5 w-3.5 text-[#00E5FF]" aria-hidden="true" />
                      <span>Ver detalles</span>
                    </button>
                  </div>
                </div>
              </div>
            </motion.article>
          ))}
        </div>
      </div>

      {/* Package Detail Modal */}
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
              className="fixed inset-0 bg-[#020408]/85 backdrop-blur-md"
            />

            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 12 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.96, y: 8 }}
              transition={{ duration: 0.26, ease: EASE_OUT }}
              className="relative z-10 flex max-h-[88dvh] w-full max-w-2xl flex-col overflow-hidden rounded-[2rem] border border-white/18 bg-[#0C121D] shadow-2xl"
            >
              <button
                type="button"
                onClick={() => setDetailPkg(null)}
                aria-label="Cerrar detalles del paquete"
                className="btn-press absolute top-4 right-4 z-20 inline-flex h-9 w-9 cursor-pointer items-center justify-center rounded-full border border-white/20 bg-[#05080E]/85 text-[#F8FAFC] backdrop-blur-md hover:border-[#00E5FF]"
              >
                <X className="h-4 w-4" />
              </button>

              <div className="aspect-[16/8] w-full shrink-0 overflow-hidden bg-[#05080E]">
                <img
                  src={detailPkg.image}
                  alt={detailPkg.title}
                  className="h-full w-full object-cover"
                />
              </div>

              <div className="flex-1 overflow-y-auto p-6 sm:p-8">
                <div className="flex flex-wrap items-baseline justify-between gap-3">
                  <div>
                    <span className="font-mono text-[11px] font-semibold tracking-[0.2em] text-[#00E5FF] uppercase">
                      {detailPkg.tag} · {detailPkg.duration}
                    </span>
                    <h3
                      id="detail-pkg-title"
                      className="mt-1 font-serif text-3xl font-semibold text-[#F8FAFC]"
                    >
                      {detailPkg.title}
                    </h3>
                  </div>
                  <span className="font-serif text-3xl font-bold text-[#00E5FF] tabular-nums">
                    ${detailPkg.price}
                  </span>
                </div>

                <p className="mt-3 text-sm leading-relaxed text-[#94A3B8]">{detailPkg.subtitle}</p>

                <div className="mt-6 space-y-5 border-t border-white/12 pt-5">
                  <div>
                    <h4 className="font-mono text-xs font-semibold tracking-wider text-[#00E5FF] uppercase">
                      Qué incluye este paquete
                    </h4>
                    <ul className="mt-3 space-y-2">
                      {detailPkg.details.incluye.map((line) => (
                        <li key={line} className="flex items-start gap-2.5 text-sm text-[#F8FAFC]">
                          <Check className="mt-0.5 h-4 w-4 shrink-0 text-[#00E5FF]" aria-hidden="true" />
                          <span>{line}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div>
                    <h4 className="font-mono text-xs font-semibold tracking-wider text-[#CBD5E1] uppercase">
                      Disponibilidad
                    </h4>
                    <ul className="mt-2.5 space-y-1.5 text-xs text-[#94A3B8]">
                      {detailPkg.details.preparacion.map((line) => (
                        <li key={line}>• {line}</li>
                      ))}
                    </ul>
                  </div>

                  <div className="rounded-2xl border border-white/10 bg-[#05080E]/70 p-4 text-xs text-[#94A3B8]">
                    <span className="font-semibold text-[#F8FAFC]">Recomendado para: </span>
                    {detailPkg.details.idealPara}
                  </div>
                </div>
              </div>

              <div className="flex items-center justify-between border-t border-white/12 bg-[#05080E]/85 px-6 py-4">
                <span className="inline-flex items-center gap-1.5 text-xs text-[#94A3B8]">
                  <Sparkles className="h-3.5 w-3.5 text-[#00E5FF]" aria-hidden="true" />
                  Agenda directo en el calendario
                </span>
                <button
                  type="button"
                  onClick={() => handleBookPackage(detailPkg)}
                  className="btn-press btn-cyber cursor-pointer rounded-full px-6 py-3 text-xs font-bold text-[#05080E]"
                >
                  Agendar este paquete →
                </button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </section>
  );
}
