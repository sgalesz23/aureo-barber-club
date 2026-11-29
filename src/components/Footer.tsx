import { ArrowRight, Lock, MessageCircle } from 'lucide-react';
import { GR_BUSINESS } from '../data/grStudiosData';
import { GrLogoBadge } from './GrLogoBadge';

interface FooterProps {
  onOpenBooking: () => void;
  onOpenAdmin: () => void;
}

const EXPLORE_LINKS = [
  { href: '#inicio', label: 'Inicio' },
  { href: '#experiencia', label: 'Estudio' },
  { href: '#barberos', label: 'Barberos' },
  { href: '#paquetes', label: 'Paquetes' },
  { href: '#servicios', label: 'Carta de Servicios' },
  { href: '#galeria', label: 'Lookbook' },
  { href: '#reservar', label: 'Calendario' },
  { href: '#resenas', label: 'Reseñas' },
  { href: '#ubicacion', label: 'Ubicación' },
];

export function Footer({ onOpenBooking, onOpenAdmin }: FooterProps) {
  return (
    <footer className="relative z-10 overflow-hidden border-t border-[#D4AF37]/20 bg-[#040405] px-4 pt-20 pb-12 sm:px-8">
      <div className="noise-bg pointer-events-none absolute inset-0 opacity-65" aria-hidden="true" />

      <div className="relative z-10 mx-auto max-w-7xl">
        <div className="flex flex-col justify-between gap-6 border-b border-white/12 pb-14 lg:flex-row lg:items-center">
          <h2 className="font-serif text-3xl font-semibold text-[#FFFFFF] sm:text-5xl">
            Reserva tu próximo corte{' '}
            <span className="italic text-[#D4AF37]">en GR Studios Barbería.</span>
          </h2>

          <button
            type="button"
            onClick={onOpenBooking}
            className="btn-press btn-gold inline-flex cursor-pointer items-center gap-2.5 self-start rounded-full px-7 py-4 text-sm font-bold text-[#070707] lg:self-auto"
          >
            <span>Agendar en Calendario</span>
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>

        <div className="grid gap-12 py-14 sm:grid-cols-2 lg:grid-cols-4">
          <div className="space-y-4">
            <div className="flex items-center gap-3.5">
              <GrLogoBadge size="md" />
              <div>
                <span className="block font-serif text-lg font-semibold tracking-[0.14em] text-[#FFFFFF]">
                  GR STUDIOS
                </span>
                <span className="font-mono text-[11px] text-[#D4AF37]">{GR_BUSINESS.est}</span>
              </div>
            </div>
            <p className="text-sm leading-relaxed text-[#A1A1AA]">{GR_BUSINESS.concept}</p>
          </div>

          <div>
            <p className="font-mono text-xs font-semibold tracking-[0.2em] text-[#D4AF37] uppercase">
              Explorar
            </p>
            <ul className="mt-4 grid grid-cols-2 gap-x-4 gap-y-2 text-xs text-[#A1A1AA]">
              {EXPLORE_LINKS.map((link) => (
                <li key={link.href}>
                  <a href={link.href} className="transition-colors hover:text-[#D4AF37]">
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <p className="font-mono text-xs font-semibold tracking-[0.2em] text-[#D4AF37] uppercase">
              Contacto &amp; Horario
            </p>
            <div className="mt-4 space-y-2 text-xs leading-relaxed text-[#A1A1AA] tabular-nums">
              <p>
                <a
                  href={GR_BUSINESS.phoneHref}
                  className="font-mono text-sm font-semibold text-[#FFFFFF] hover:text-[#D4AF37]"
                >
                  {GR_BUSINESS.phoneDisplay}
                </a>
              </p>
              <p>
                {GR_BUSINESS.addressLine1} ({GR_BUSINESS.addressNote})
              </p>
              <p>{GR_BUSINESS.city}</p>
              <p className="font-medium text-[#D4AF37]">{GR_BUSINESS.hours}</p>
            </div>
          </div>

          <div>
            <p className="font-mono text-xs font-semibold tracking-[0.2em] text-[#D4AF37] uppercase">
              Redes &amp; Administración
            </p>
            <div className="mt-4 flex flex-wrap items-center gap-2.5">
              <a
                href={GR_BUSINESS.instagramUrl}
                target="_blank"
                rel="noreferrer"
                aria-label="Instagram @grstudiove"
                className="btn-press inline-flex items-center gap-2 rounded-full border border-white/20 bg-[#121214] px-4 py-2 text-xs font-medium text-[#FFFFFF] hover:border-[#D4AF37] hover:text-[#D4AF37]"
              >
                <svg
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  className="h-4 w-4 text-[#D4AF37]"
                  aria-hidden="true"
                >
                  <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
                  <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
                  <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
                </svg>
                <span>{GR_BUSINESS.handle}</span>
              </a>

              <a
                href={GR_BUSINESS.whatsappUrl}
                target="_blank"
                rel="noreferrer"
                className="btn-press inline-flex items-center gap-2 rounded-full border border-white/20 bg-[#121214] px-4 py-2 text-xs font-medium text-[#FFFFFF] hover:border-[#D4AF37] hover:text-[#D4AF37]"
              >
                <MessageCircle className="h-4 w-4 text-[#D4AF37]" aria-hidden="true" />
                <span>WhatsApp</span>
              </a>

              <button
                type="button"
                onClick={onOpenAdmin}
                className="btn-press inline-flex cursor-pointer items-center gap-1.5 rounded-full border border-white/20 bg-[#121214] px-4 py-2 text-xs font-medium text-[#E4E4E7] hover:border-[#D4AF37] hover:text-[#FFFFFF]"
              >
                <Lock className="h-3.5 w-3.5 text-[#D4AF37]" aria-hidden="true" />
                <span>Acceso personal</span>
              </button>
            </div>
          </div>
        </div>

        <div className="flex flex-col items-center justify-between gap-4 border-t border-white/10 pt-8 text-xs text-[#A1A1AA] sm:flex-row">
          <p>
            © {new Date().getFullYear()} {GR_BUSINESS.brand} · {GR_BUSINESS.est}
          </p>
          <p>El Viñedo, Valencia · Estado Carabobo, Venezuela</p>
        </div>

        <p
          aria-hidden="true"
          className="pointer-events-none mt-8 text-center font-serif text-[3.5rem] leading-none font-semibold tracking-[0.18em] text-white/[0.03] select-none sm:text-[8rem]"
        >
          GR STUDIOS
        </p>
      </div>
    </footer>
  );
}
