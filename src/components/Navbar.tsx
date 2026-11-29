import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { ArrowRight, Lock, Menu, Scissors, X } from 'lucide-react';

interface NavbarProps {
  onOpenBooking: () => void;
  onOpenAdmin: () => void;
}

const NAV_LINKS = [
  { href: '#inicio', id: 'inicio', label: 'Inicio' },
  { href: '#experiencia', id: 'experiencia', label: 'Experiencia' },
  { href: '#barberos', id: 'barberos', label: 'Barberos' },
  { href: '#paquetes', id: 'paquetes', label: 'Rituales' },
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
          ? 'border-b border-[#F3E9D2]/12 bg-[#0B1914]/86 py-3 shadow-[0_14px_40px_rgba(0,0,0,0.45)] backdrop-blur-xl'
          : 'border-b border-transparent bg-transparent py-4'
      }`}
    >
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-4 sm:px-8">
        {/* Left circular crest disc */}
        <a
          href="#inicio"
          aria-label="AUREO Barber Club - Inicio"
          className="logo-disc flex h-13 w-13 shrink-0 items-center justify-center rounded-full border border-[#F3E9D2]/30 bg-gradient-to-br from-[#1B3A2E] to-[#0B1914] shadow-[0_8px_24px_rgba(0,0,0,0.45)] sm:h-14 sm:w-14"
        >
          <div className="flex flex-col items-center leading-none">
            <Scissors className="h-4 w-4 text-[#E85D3F]" aria-hidden="true" />
            <span className="mt-1 font-serif text-[9px] font-semibold tracking-[0.2em] text-[#F3E9D2]">
              AUREO
            </span>
          </div>
        </a>

        {/* Center inline navigation */}
        <nav aria-label="Principal" className="hidden items-center gap-5 xl:flex">
          {NAV_LINKS.map((link) => {
            const isActive = activeId === link.id;
            return (
              <a
                key={link.id}
                href={link.href}
                className={`relative py-1 text-[13px] font-medium transition-colors duration-200 ${
                  isActive ? 'text-[#FAF8F5]' : 'text-[#FAF8F5]/75 hover:text-[#FAF8F5]'
                }`}
              >
                <span>{link.label}</span>
                <span
                  aria-hidden="true"
                  className={`absolute inset-x-0 -bottom-1 h-[1.5px] origin-left rounded-full bg-[#E85D3F] transition-transform duration-200 ${
                    isActive ? 'scale-x-100' : 'scale-x-0 hover:scale-x-100'
                  }`}
                />
              </a>
            );
          })}

          <button
            type="button"
            onClick={onOpenAdmin}
            className="inline-flex cursor-pointer items-center gap-1.5 py-1 text-[13px] font-medium text-[#F3E9D2]/85 transition-colors hover:text-[#E85D3F]"
          >
            <Lock className="h-3.5 w-3.5 text-[#E85D3F]" aria-hidden="true" />
            <span>Acceso personal</span>
          </button>
        </nav>

        {/* Right CTA + Mobile Toggle */}
        <div className="flex items-center gap-2.5">
          <button
            type="button"
            onClick={onOpenAdmin}
            className="btn-press inline-flex cursor-pointer items-center gap-1.5 rounded-full border border-[#F3E9D2]/20 bg-[#13261F]/80 px-3.5 py-2 text-xs font-medium text-[#F3E9D2] backdrop-blur-md hover:border-[#E85D3F] xl:hidden"
          >
            <Lock className="h-3 w-3 text-[#E85D3F]" aria-hidden="true" />
            <span>Admin</span>
          </button>

          <button
            type="button"
            onClick={onOpenBooking}
            className="group btn-press btn-terracotta relative hidden cursor-pointer items-center gap-2 overflow-hidden rounded-full px-6 py-3 text-xs font-semibold tracking-wide text-[#FAF8F5] sm:inline-flex"
          >
            <span
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-white/25 to-transparent transition-transform duration-700 group-hover:translate-x-full"
            />
            <span className="relative z-10">Reservar Ahora</span>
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
            className="btn-press inline-flex h-10 w-10 cursor-pointer items-center justify-center rounded-full border border-[#F3E9D2]/20 bg-[#13261F]/85 text-[#FAF8F5] backdrop-blur-md xl:hidden"
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Responsive Mobile Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, y: -8, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -8, scale: 0.98 }}
            transition={{ duration: 0.22, ease: [0.23, 1, 0.32, 1] }}
            className="mx-4 mt-3 rounded-3xl border border-[#F3E9D2]/15 bg-[#13261F]/95 p-5 shadow-2xl backdrop-blur-xl xl:hidden"
          >
            <div className="grid grid-cols-2 gap-1.5">
              {NAV_LINKS.map((link) => (
                <a
                  key={link.id}
                  href={link.href}
                  onClick={() => setMobileOpen(false)}
                  className="rounded-2xl px-4 py-2.5 text-sm font-medium text-[#FAF8F5] transition-colors hover:bg-[#E85D3F]/15 hover:text-[#F3E9D2]"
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
                className="btn-press inline-flex cursor-pointer items-center justify-center gap-1.5 rounded-full border border-[#F3E9D2]/20 bg-[#0B1914] px-4 py-3 text-xs font-semibold text-[#F3E9D2]"
              >
                <Lock className="h-3.5 w-3.5 text-[#E85D3F]" aria-hidden="true" />
                <span>Acceso personal</span>
              </button>
              <button
                type="button"
                onClick={() => {
                  setMobileOpen(false);
                  onOpenBooking();
                }}
                className="btn-press btn-terracotta cursor-pointer rounded-full px-4 py-3 text-xs font-semibold text-[#FAF8F5]"
              >
                Reservar Ahora
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
