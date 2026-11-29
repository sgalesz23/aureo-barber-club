import { ArrowUpRight, Clock, MapPin, Phone, Scissors } from 'lucide-react';

const MAP_QUERY = encodeURIComponent('Av. Presidente Masaryk 418, Polanco, Ciudad de México');
const GOOGLE_MAPS_EMBED = `https://www.google.com/maps?q=${MAP_QUERY}&output=embed`;
const GOOGLE_MAPS_LINK = `https://www.google.com/maps/search/?api=1&query=${MAP_QUERY}`;

export function Footer() {
  return (
    <footer
      id="ubicacion"
      className="relative z-10 border-t border-[#F3E9D2]/12 bg-[#07110D] px-6 pt-20 pb-12"
    >
      <div className="mx-auto max-w-6xl">
        <div className="grid gap-12 lg:grid-cols-12">
          {/* Brand & Contact */}
          <div className="space-y-8 lg:col-span-5">
            <div className="flex items-center gap-3">
              <span className="flex h-9 w-9 items-center justify-center rounded-full border border-[#E85D3F]/50 bg-[#E85D3F]/15 text-[#E85D3F]">
                <Scissors className="h-4 w-4" aria-hidden="true" />
              </span>
              <span className="font-serif text-xl font-semibold tracking-[0.18em] text-[#FAF8F5]">
                AUREO BARBER CLUB
              </span>
            </div>

            <p className="max-w-sm text-sm leading-relaxed text-[#9DB2A8]">
              Barbería contemporánea en Polanco. Precisión artesanal, botánica masculina y rituales
              sin prisa.
            </p>

            <div className="space-y-4 text-sm">
              <div className="flex items-start gap-3">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#E85D3F]" aria-hidden="true" />
                <div>
                  <p className="font-medium text-[#FAF8F5]">
                    Av. Presidente Masaryk 418, Polanco
                  </p>
                  <p className="text-xs text-[#9DB2A8]">
                    Ciudad de México · Valet y estacionamiento exclusivo
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <Clock className="mt-0.5 h-4 w-4 shrink-0 text-[#E85D3F]" aria-hidden="true" />
                <div className="space-y-0.5 text-[#9DB2A8] tabular-nums">
                  <p>
                    <span className="text-[#FAF8F5]">Mar – Sáb:</span> 10:00 – 21:00
                  </p>
                  <p>
                    <span className="text-[#FAF8F5]">Domingos:</span> 11:00 – 16:00
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-3">
                <Phone className="h-4 w-4 shrink-0 text-[#E85D3F]" aria-hidden="true" />
                <a
                  href="tel:+525541208900"
                  className="text-[#FAF8F5] transition-colors hover:text-[#E85D3F] tabular-nums"
                >
                  +52 55 4120 8900
                </a>
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-3">
              <a
                href="https://instagram.com"
                target="_blank"
                rel="noreferrer"
                className="group btn-press inline-flex items-center gap-2.5 rounded-full border border-[#F3E9D2]/18 bg-[#13261F] px-5 py-2.5 text-xs font-semibold text-[#F3E9D2] hover:border-[#E85D3F] hover:bg-[#E85D3F] hover:text-[#FAF8F5]"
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
                <span>@aureobarberclub</span>
                <ArrowUpRight
                  className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                  aria-hidden="true"
                />
              </a>

              <a
                href={GOOGLE_MAPS_LINK}
                target="_blank"
                rel="noreferrer"
                className="group btn-press inline-flex items-center gap-2 rounded-full border border-[#F3E9D2]/18 bg-[#0B1914] px-5 py-2.5 text-xs font-semibold text-[#FAF8F5] hover:border-[#E85D3F] hover:text-[#E85D3F]"
              >
                <MapPin className="h-3.5 w-3.5 text-[#E85D3F]" aria-hidden="true" />
                <span>Abrir en Google Maps</span>
                <ArrowUpRight
                  className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                  aria-hidden="true"
                />
              </a>
            </div>
          </div>

          {/* Real Interactive Google Maps Embed */}
          <div className="lg:col-span-7">
            <div className="relative h-80 w-full overflow-hidden rounded-3xl border border-[#F3E9D2]/15 bg-[#13261F] shadow-2xl sm:h-96">
              <iframe
                title="Ubicación real de AUREO Barber Club en Google Maps"
                src={GOOGLE_MAPS_EMBED}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                className="h-full w-full border-0 brightness-90 contrast-105 saturate-85"
                allowFullScreen
              />

              <div className="pointer-events-none absolute bottom-4 left-4 rounded-2xl border border-[#F3E9D2]/20 bg-[#0B1914]/90 px-4 py-2.5 shadow-lg backdrop-blur-md">
                <p className="font-serif text-sm font-semibold text-[#FAF8F5]">AUREO BARBER CLUB</p>
                <p className="text-xs text-[#E85D3F]">Av. Presidente Masaryk 418 · Polanco</p>
              </div>
            </div>
          </div>
        </div>

        <div className="mt-14 flex flex-col items-center justify-between gap-4 border-t border-[#F3E9D2]/10 pt-8 text-xs text-[#9DB2A8] sm:flex-row">
          <p>© {new Date().getFullYear()} AUREO BARBER CLUB. Todos los derechos reservados.</p>
          <p>Terracota &amp; Esmeralda Moderno · Sastrería Capilar</p>
        </div>
      </div>
    </footer>
  );
}
