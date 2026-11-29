import { ArrowRight, Lock, Scissors } from 'lucide-react';

interface FooterProps {
  onOpenBooking: () => void;
  onOpenAdmin: () => void;
}

const EXPLORE_LINKS = [
  { href: '#inicio', label: 'Inicio' },
  { href: '#experiencia', label: 'Experiencia' },
  { href: '#barberos', label: 'Master Barbers' },
  { href: '#paquetes', label: 'Rituales' },
  { href: '#servicios', label: 'Carta de Servicios' },
  { href: '#galeria', label: 'Galería Lookbook' },
  { href: '#reservar', label: 'Agenda en Vivo' },
  { href: '#resenas', label: 'Reseñas' },
  { href: '#ubicacion', label: 'Ubicación' },
];

export function Footer({ onOpenBooking, onOpenAdmin }: FooterProps) {
  return (
    <footer className="relative z-10 overflow-hidden border-t border-[#F3E9D2]/12 bg-[#07110D] px-4 pt-20 pb-12 sm:px-8">
      <div className="noise-bg pointer-events-none absolute inset-0 opacity-60" aria-hidden="true" />

      <div className="relative z-10 mx-auto max-w-7xl">
        {/* Top CTA Row matching Paulina Mar footer */}
        <div className="flex flex-col justify-between gap-6 border-b border-[#F3E9D2]/12 pb-14 lg:flex-row lg:items-center">
          <h2 className="font-serif text-3xl font-light text-[#FAF8F5] sm:text-5xl">
            Tu próximo ritual en AUREO{' '}
            <span className="italic font-normal text-[#E85D3F]">te está esperando.</span>
          </h2>

          <button
            type="button"
            onClick={onOpenBooking}
            className="btn-press btn-terracotta inline-flex cursor-pointer items-center gap-2.5 self-start rounded-full px-7 py-4 text-sm font-semibold text-[#FAF8F5] lg:self-auto"
          >
            <span>Reservar Ahora</span>
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>

        {/* 4-Column Middle Grid */}
        <div className="grid gap-12 py-14 sm:grid-cols-2 lg:grid-cols-4">
          <div className="space-y-4">
            <div className="flex items-center gap-3">
              <span className="flex h-11 w-11 items-center justify-center rounded-full border border-[#F3E9D2]/25 bg-[#13261F] text-[#E85D3F]">
                <Scissors className="h-5 w-5" aria-hidden="true" />
              </span>
              <span className="font-serif text-xl font-semibold tracking-[0.16em] text-[#FAF8F5]">
                AUREO
              </span>
            </div>
            <p className="text-sm leading-relaxed text-[#9DB2A8]">
              Barbería contemporánea de autor. Sastrería capilar, navaja clásica y cuidado facial en
              Polanco.
            </p>
          </div>

          <div>
            <p className="text-xs font-semibold tracking-[0.2em] text-[#F3E9D2] uppercase">
              Explorar
            </p>
            <ul className="mt-4 grid grid-cols-2 gap-x-4 gap-y-2 text-xs text-[#9DB2A8]">
              {EXPLORE_LINKS.map((link) => (
                <li key={link.href}>
                  <a href={link.href} className="transition-colors hover:text-[#E85D3F]">
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <p className="text-xs font-semibold tracking-[0.2em] text-[#F3E9D2] uppercase">
              Contacto
            </p>
            <div className="mt-4 space-y-2 text-xs leading-relaxed text-[#9DB2A8] tabular-nums">
              <p className="text-[#FAF8F5]">+52 55 4120 8900</p>
              <p>Av. Presidente Masaryk 418, Polanco, CDMX</p>
              <p>Mar – Sáb: 10:00 – 21:00</p>
              <p>Domingos: 11:00 – 16:00</p>
            </div>
          </div>

          <div>
            <p className="text-xs font-semibold tracking-[0.2em] text-[#F3E9D2] uppercase">
              Síguenos &amp; Gestión
            </p>
            <div className="mt-4 flex flex-wrap items-center gap-2.5">
              <a
                href="https://instagram.com"
                target="_blank"
                rel="noreferrer"
                aria-label="Instagram"
                className="btn-press flex h-10 w-10 items-center justify-center rounded-full border border-[#F3E9D2]/18 bg-[#13261F] text-[#F3E9D2] hover:border-[#E85D3F] hover:bg-[#E85D3F] hover:text-[#FAF8F5]"
              >
                <svg
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  className="h-4 w-4"
                  aria-hidden="true"
                >
                  <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
                  <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
                  <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
                </svg>
              </a>

              <button
                type="button"
                onClick={onOpenAdmin}
                className="btn-press inline-flex cursor-pointer items-center gap-1.5 rounded-full border border-[#F3E9D2]/18 bg-[#13261F] px-4 py-2 text-xs font-medium text-[#F3E9D2] hover:border-[#E85D3F]"
              >
                <Lock className="h-3.5 w-3.5 text-[#E85D3F]" aria-hidden="true" />
                <span>Acceso personal</span>
              </button>
            </div>
          </div>
        </div>

        {/* Legal bottom bar */}
        <div className="flex flex-col items-center justify-between gap-4 border-t border-[#F3E9D2]/10 pt-8 text-xs text-[#9DB2A8] sm:flex-row">
          <p>© {new Date().getFullYear()} AUREO BARBER CLUB. Todos los derechos reservados.</p>
          <p>Terracota &amp; Esmeralda Moderno · Polanco, CDMX</p>
        </div>

        {/* Oversized subtle brand watermark inspired by Paulina Mar */}
        <p
          aria-hidden="true"
          className="pointer-events-none mt-8 text-center font-serif text-[4.5rem] leading-none font-semibold tracking-[0.18em] text-[#F3E9D2]/[0.035] select-none sm:text-[9rem]"
        >
          AUREO
        </p>
      </div>
    </footer>
  );
}
