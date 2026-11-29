import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { Menu, Scissors, X } from 'lucide-react';

interface NavbarProps {
  onOpenBooking: () => void;
}

const NAV_LINKS = [
  { href: '#servicios', label: 'Servicios' },
  { href: '#barberos', label: 'Barberos' },
  { href: '#galeria', label: 'Galería' },
  { href: '#ubicacion', label: 'Ubicación' },
];

export function Navbar({ onOpenBooking }: NavbarProps) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 36);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const handleNavClick = () => {
    setMobileOpen(false);
  };

  return (
    <header className="fixed inset-x-0 top-0 z-40 px-4 pt-4 sm:px-6">
      <nav
        aria-label="Navegación principal"
        className={`mx-auto flex max-w-6xl items-center justify-between rounded-full border px-5 py-3 transition-[background-color,border-color,box-shadow] duration-300 ${
          scrolled
            ? 'border-white/12 bg-[#141414]/85 shadow-[0_16px_40px_rgba(0,0,0,0.55)] backdrop-blur-xl'
            : 'border-white/8 bg-[#0A0A0A]/55 backdrop-blur-md'
        }`}
      >
        <a
          href="#"
          className="group flex items-center gap-2.5 text-[#F5F5F7] focus-visible:rounded-full"
        >
          <span className="flex h-8 w-8 items-center justify-center rounded-full border border-[#C6A87C]/40 bg-[#C6A87C]/10 text-[#C6A87C] transition-colors duration-200 group-hover:bg-[#C6A87C]/20">
            <Scissors className="h-4 w-4" aria-hidden="true" />
          </span>
          <span className="font-serif text-lg font-semibold tracking-[0.22em] text-[#F5F5F7]">
            AUREO
          </span>
        </a>

        <div className="hidden items-center gap-8 md:flex">
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="text-sm font-medium text-[#8E8E93] transition-colors duration-200 hover:text-[#F5F5F7]"
            >
              {link.label}
            </a>
          ))}
        </div>

        <div className="flex items-center gap-3">
          <button
            type="button"
            onClick={onOpenBooking}
            className="btn-press hidden cursor-pointer items-center gap-2 rounded-full bg-[#C6A87C] px-5 py-2 text-sm font-semibold text-[#0A0A0A] hover:bg-[#D9C09A] sm:inline-flex"
          >
            Reservar Cita
          </button>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-label={mobileOpen ? 'Cerrar menú' : 'Abrir menú'}
            className="btn-press inline-flex h-10 w-10 cursor-pointer items-center justify-center rounded-full border border-white/12 bg-[#1C1C1E] text-[#F5F5F7] md:hidden"
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </nav>

      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, y: -8, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -8, scale: 0.98 }}
            transition={{ duration: 0.22, ease: [0.23, 1, 0.32, 1] }}
            className="mx-auto mt-3 max-w-6xl rounded-2xl border border-white/10 bg-[#141414]/95 p-5 shadow-2xl backdrop-blur-xl md:hidden"
          >
            <div className="flex flex-col gap-1">
              {NAV_LINKS.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={handleNavClick}
                  className="rounded-xl px-4 py-3 text-base font-medium text-[#F5F5F7] transition-colors hover:bg-white/5 hover:text-[#C6A87C]"
                >
                  {link.label}
                </a>
              ))}
            </div>
            <button
              type="button"
              onClick={() => {
                setMobileOpen(false);
                onOpenBooking();
              }}
              className="btn-press mt-4 w-full cursor-pointer rounded-full bg-[#C6A87C] px-5 py-3 text-center text-sm font-semibold text-[#0A0A0A] hover:bg-[#D9C09A]"
            >
              Reservar Cita
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
