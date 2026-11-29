import { motion } from 'motion/react';
import { Calendar, Sparkles } from 'lucide-react';
import { BARBERS, type BarberItem } from '../data/aureoData';
import { SpotlightCard } from './SpotlightCard';

interface BarbersSectionProps {
  onBookBarber: (barber: BarberItem) => void;
}

const EASE_OUT = [0.23, 1, 0.32, 1] as const;

export function BarbersSection({ onBookBarber }: BarbersSectionProps) {
  return (
    <section
      id="barberos"
      className="relative border-t border-white/8 bg-[#0A0A0A] px-6 py-24 sm:py-32"
    >
      <div className="mx-auto max-w-6xl">
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.55, ease: EASE_OUT }}
          className="max-w-2xl"
        >
          <h2 className="font-serif text-3xl font-semibold tracking-[-0.02em] text-[#F5F5F7] sm:text-5xl">
            Master Barbers
          </h2>
          <p className="mt-4 text-base leading-relaxed text-[#8E8E93]">
            Artesanos dedicados al equilibrio entre proporción facial, textura y estilo atemporal.
          </p>
        </motion.div>

        <div className="mt-14 grid gap-7 md:grid-cols-3">
          {BARBERS.map((barber, index) => (
            <motion.div
              key={barber.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.5, delay: index * 0.08, ease: EASE_OUT }}
            >
              <SpotlightCard className="group card-hover-lift h-full">
                <div className="relative aspect-[3/4] overflow-hidden bg-[#141414]">
                  <img
                    src={barber.image}
                    alt={`${barber.name}, ${barber.role}`}
                    loading="lazy"
                    className="h-full w-full object-cover object-top grayscale contrast-115 transition-transform duration-700 ease-[cubic-bezier(0.23,1,0.32,1)] group-hover:scale-105 group-hover:grayscale-0"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#0A0A0A] via-[#0A0A0A]/35 to-transparent" />

                  {/* Hover / focus reveal panel on desktop; always readable on touch */}
                  <div className="absolute inset-x-0 bottom-0 p-6">
                    <div className="translate-y-2 transition-transform duration-300 ease-[cubic-bezier(0.23,1,0.32,1)] group-hover:translate-y-0">
                      <p className="text-xs font-medium tracking-[0.16em] text-[#C6A87C] uppercase">
                        {barber.role}
                      </p>
                      <h3 className="mt-1.5 font-serif text-2xl font-semibold text-[#F5F5F7]">
                        {barber.name}
                      </h3>

                      <div className="mt-3 space-y-2 border-t border-white/12 pt-3 opacity-100 transition-opacity duration-300 md:opacity-0 md:group-focus-within:opacity-100 md:group-hover:opacity-100">
                        <p className="flex items-center gap-1.5 text-xs font-medium text-[#F5F5F7]">
                          <Sparkles className="h-3.5 w-3.5 shrink-0 text-[#C6A87C]" aria-hidden="true" />
                          <span>{barber.experience}</span>
                        </p>
                        <p className="text-xs leading-relaxed text-[#8E8E93]">{barber.specialty}</p>
                        <button
                          type="button"
                          onClick={() => onBookBarber(barber)}
                          className="btn-press mt-2 inline-flex w-full cursor-pointer items-center justify-center gap-2 rounded-full bg-[#C6A87C] px-4 py-2.5 text-xs font-semibold text-[#0A0A0A] hover:bg-[#D9C09A]"
                        >
                          <Calendar className="h-3.5 w-3.5" aria-hidden="true" />
                          <span>Reservar con {barber.name.split(' ')[0]}</span>
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              </SpotlightCard>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
