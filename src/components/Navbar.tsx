import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { ArrowRight, Lock, Menu, X } from 'lucide-react';
import { GR_BUSINESS } from '../data/grStudiosData';
import { GrLogoBadge } from './GrLogoBadge';

interface NavbarProps {
  onOpenBooking: () => void;
  onOpenAdmin: () => void;
}

const NAV_LINKS = [
  { href: '#inicio', id: 'inicio', label: 'Inicio' },
  { href: '#experiencia', id: 'experiencia', label: 'Estudio' },
  { href: '#barberos', id: 'barberos', label: 'Barberos' },
  { href: '#paquetes', id: 'paquetes', label: 'Paquetes' },
  { href: '#servicios', id: 'servicios', label: 'Carta' },
  { href: '#galeria', id: 'galeria', label: 'Galería' },
  { href: '#reservar', id: 'reservar', label: 'Agenda' },
  { href: '#resenas', id: 'resenas', label: 'Reseñas' },
  { href: '#ubicacion', id: 'ubicacion', label: 'Ubicación' },
];

export function Navbar({ onOpenBooking, onOpenAdmin }: NavbarProps) {
  const [scrolled, setScrolled] = useState(false);
  const [activeId, setActiveId] = useState('inicio');
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 40);
      const scrollPos = window.scrollY + 140;
      for (let i = NAV_LINKS.length - 1; i >= 0; i--) {
        const el = document.getElementById(NAV_LINKS[i].id);
        if (el && el.offsetTop <= scrollPos) {
          setActiveId(NAV_LINKS[i].id);
          break;
        }
      }
    };

    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <header
      id="nav"
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-500 ${
        scrolled
          ? 'border-b border-[#D4AF37]/20 bg-[#070707]/90 py-2.5 shadow-[0_14px_40px_rgba(0,0,0,0.75)] backdrop-blur-xl'
          : 'border-b border-transparent bg-transparent py-3.5'
      }`}
    >
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-4 sm:px-8">
        <a
          href="#inicio"
          aria-label="GR Studios Barbería - Inicio"
          className="group flex items-center gap-3"
        >
          <GrLogoBadge size="sm" />
          <div className="hidden sm:block">
            <span className="block font-serif text-sm font-semibold tracking-[0.18em] text-[#FFFFFF]">
              GR STUDIOS
            </span>
            <span className="mt-0.5 inline-flex items-center gap-1.5 font-mono text-[10px] font-medium tracking-wider text-[#D4AF37]">
              <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-[#10B981]" />
              {GR_BUSINESS.liveBadge}
            </span>
          </div>
        </a>

        <nav aria-label="Principal" className="hidden items-center gap-5 xl:flex">
          {NAV_LINKS.map((link) => {
            const isActive = activeId === link.id;
            return (
              <a
                key={link.id}
                href={link.href}
                className={`relative py-1 text-[13px] font-medium transition-colors duration-200 ${
                  isActive ? 'text-[#D4AF37]' : 'text-[#A1A1AA] hover:text-[#FFFFFF]'
                }`}
              >
                <span>{link.label}</span>
                <span
                  aria-hidden="true"
                  className={`absolute inset-x-0 -bottom-1 h-[1.5px] origin-left rounded-full bg-[#D4AF37] transition-transform duration-200 ${
                    isActive ? 'scale-x-100' : 'scale-x-0 hover:scale-x-100'
                  }`}
                />
              </a>
            );
          })}

          <button
            type="button"
            onClick={onOpenAdmin}
            className="inline-flex cursor-pointer items-center gap-1.5 py-1 text-[13px] font-medium text-[#FFFFFF]/80 transition-colors hover:text-[#D4AF37]"
          >
            <Lock className="h-3.5 w-3.5 text-[#D4AF37]" aria-hidden="true" />
            <span>Acceso personal</span>
          </button>
        </nav>

        <div className="flex items-center gap-2.5">
          <button
            type="button"
            onClick={onOpenAdmin}
            className="btn-press inline-flex cursor-pointer items-center gap-1.5 rounded-full border border-white/15 bg-[#121214]/90 px-3.5 py-2 text-xs font-medium text-[#FFFFFF] backdrop-blur-md hover:border-[#D4AF37] xl:hidden"
          >
            <Lock className="h-3 w-3 text-[#D4AF37]" aria-hidden="true" />
            <span>Admin</span>
          </button>

          <button
            type="button"
            onClick={onOpenBooking}
            className="group btn-press btn-gold relative hidden cursor-pointer items-center gap-2 overflow-hidden rounded-full px-6 py-2.5 text-xs font-bold tracking-wide text-[#070707] sm:inline-flex"
          >
            <span
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-white/45 to-transparent transition-transform duration-700 group-hover:translate-x-full"
            />
            <span className="relative z-10">Reservar Cita</span>
            <ArrowRight
              className="relative z-10 h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-0.5"
              aria-hidden="true"
            />
          </button>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-label={mobileOpen ? 'Cerrar menú' : 'Abrir menú'}
            className="btn-press inline-flex h-10 w-10 cursor-pointer items-center justify-center rounded-full border border-white/20 bg-[#121214]/90 text-[#FFFFFF] backdrop-blur-md xl:hidden"
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, y: -8, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -8, scale: 0.98 }}
            transition={{ duration: 0.22, ease: [0.23, 1, 0.32, 1] }}
            className="mx-4 mt-3 rounded-3xl border border-[#D4AF37]/25 bg-[#121214]/95 p-5 shadow-2xl backdrop-blur-xl xl:hidden"
          >
            <div className="mb-3 flex items-center gap-2 rounded-2xl border border-[#D4AF37]/30 bg-[#070707] px-3.5 py-2 font-mono text-[11px] font-medium text-[#D4AF37]">
              <span className="h-2 w-2 animate-pulse rounded-full bg-[#10B981]" />
              <span>{GR_BUSINESS.liveBadge}</span>
            </div>

            <div className="grid grid-cols-2 gap-1.5">
              {NAV_LINKS.map((link) => (
                <a
                  key={link.id}
                  href={link.href}
                  onClick={() => setMobileOpen(false)}
                  className="rounded-2xl px-4 py-2.5 text-sm font-medium text-[#FFFFFF] transition-colors hover:bg-[#D4AF37]/15 hover:text-[#D4AF37]"
                >
                  {link.label}
                </a>
              ))}
            </div>
            <div className="mt-4 grid grid-cols-2 gap-2.5">
              <button
                type="button"
                onClick={() => {
                  setMobileOpen(false);
                  onOpenAdmin();
                }}
                className="btn-press inline-flex cursor-pointer items-center justify-center gap-1.5 rounded-full border border-white/20 bg-[#070707] px-4 py-3 text-xs font-semibold text-[#FFFFFF]"
              >
                <Lock className="h-3.5 w-3.5 text-[#D4AF37]" aria-hidden="true" />
                <span>Acceso personal</span>
              </button>
              <button
                type="button"
                onClick={() => {
                  setMobileOpen(false);
                  onOpenBooking();
                }}
                className="btn-press btn-gold cursor-pointer rounded-full px-4 py-3 text-xs font-bold text-[#070707]"
              >
                Reservar Cita
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
