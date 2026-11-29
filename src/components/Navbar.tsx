import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { ArrowUpRight, Menu, Scissors, ShieldCheck, X } from 'lucide-react';

interface NavbarProps {
  onOpenBooking: () => void;
  onOpenAdmin: () => void;
}

const NAV_LINKS = [
  { href: '#servicios', label: 'Servicios' },
  { href: '#barberos', label: 'Barberos' },
  { href: '#agenda', label: 'Agenda' },
  { href: '#galeria', label: 'Galería' },
  { href: '#ubicacion', label: 'Ubicación' },
];

export function Navbar({ onOpenBooking, onOpenAdmin }: NavbarProps) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 36);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <header className="fixed inset-x-0 top-0 z-40 px-4 pt-4 sm:px-6">
      <nav
        aria-label="Navegación principal"
        className={`mx-auto flex max-w-6xl items-center justify-between rounded-full border px-5 py-3 transition-[background-color,border-color,box-shadow] duration-300 ${
          scrolled
            ? 'border-[#F3E9D2]/16 bg-[#13261F]/88 shadow-[0_18px_45px_rgba(0,0,0,0.5)] backdrop-blur-xl'
            : 'border-[#F3E9D2]/12 bg-[#0B1914]/60 backdrop-blur-md'
        }`}
      >
        <a
          href="#"
          className="group flex items-center gap-2.5 text-[#FAF8F5] focus-visible:rounded-full"
        >
          <span className="flex h-8 w-8 items-center justify-center rounded-full border border-[#E85D3F]/50 bg-[#E85D3F]/15 text-[#E85D3F] transition-transform duration-300 group-hover:rotate-12 group-hover:bg-[#E85D3F] group-hover:text-[#FAF8F5]">
            <Scissors className="h-4 w-4" aria-hidden="true" />
          </span>
          <span className="font-serif text-lg font-semibold tracking-[0.18em] text-[#FAF8F5]">
            AUREO
          </span>
        </a>

        <div className="hidden items-center gap-8 md:flex">
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="group relative py-1 text-sm font-medium text-[#9DB2A8] transition-colors duration-200 hover:text-[#FAF8F5]"
            >
              <span>{link.label}</span>
              <span
                aria-hidden="true"
                className="absolute inset-x-0 bottom-0 h-[2px] origin-left scale-x-0 rounded-full bg-[#E85D3F] transition-transform duration-200 ease-[cubic-bezier(0.23,1,0.32,1)] group-hover:scale-x-100"
              />
            </a>
          ))}
        </div>

        <div className="flex items-center gap-2.5">
          <button
            type="button"
            onClick={onOpenAdmin}
            className="btn-press hidden cursor-pointer items-center gap-1.5 rounded-full border border-[#F3E9D2]/15 bg-[#0B1914]/65 px-3.5 py-2 text-xs font-medium text-[#F3E9D2] hover:border-[#E85D3F] hover:text-[#FAF8F5] sm:inline-flex"
          >
            <ShieldCheck className="h-3.5 w-3.5 text-[#E85D3F]" aria-hidden="true" />
            <span>Admin</span>
          </button>

          <button
            type="button"
            onClick={onOpenBooking}
            className="group btn-press terracotta-glow hidden cursor-pointer items-center gap-1.5 rounded-full bg-[#E85D3F] px-5 py-2.5 text-sm font-semibold text-[#FAF8F5] hover:bg-[#F47458] sm:inline-flex"
          >
            <span>Reservar Cita</span>
            <ArrowUpRight
              className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
              aria-hidden="true"
            />
          </button>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-label={mobileOpen ? 'Cerrar menú' : 'Abrir menú'}
            className="btn-press inline-flex h-10 w-10 cursor-pointer items-center justify-center rounded-full border border-[#F3E9D2]/15 bg-[#13261F] text-[#FAF8F5] md:hidden"
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </nav>

      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, y: -8, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -8, scale: 0.97 }}
            transition={{ duration: 0.22, ease: [0.23, 1, 0.32, 1] }}
            className="mx-auto mt-3 max-w-6xl rounded-3xl border border-[#F3E9D2]/15 bg-[#13261F]/95 p-5 shadow-2xl backdrop-blur-xl md:hidden"
          >
            <div className="flex flex-col gap-1">
              {NAV_LINKS.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={() => setMobileOpen(false)}
                  className="rounded-2xl px-4 py-3 text-base font-medium text-[#FAF8F5] transition-colors hover:bg-[#E85D3F]/15 hover:text-[#F3E9D2]"
                >
                  {link.label}
                </a>
              ))}
            </div>
            <div className="mt-4 grid grid-cols-2 gap-2">
              <button
                type="button"
                onClick={() => {
                  setMobileOpen(false);
                  onOpenAdmin();
                }}
                className="btn-press inline-flex cursor-pointer items-center justify-center gap-1.5 rounded-full border border-[#F3E9D2]/18 bg-[#0B1914] px-4 py-3 text-xs font-semibold text-[#F3E9D2]"
              >
                <ShieldCheck className="h-3.5 w-3.5 text-[#E85D3F]" aria-hidden="true" />
                <span>Admin</span>
              </button>
              <button
                type="button"
                onClick={() => {
                  setMobileOpen(false);
                  onOpenBooking();
                }}
                className="btn-press cursor-pointer rounded-full bg-[#E85D3F] px-4 py-3 text-center text-xs font-semibold text-[#FAF8F5] hover:bg-[#F47458]"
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
