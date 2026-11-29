import { Clock, MapPin, Phone, Scissors } from 'lucide-react';

export function Footer() {
  return (
    <footer
      id="ubicacion"
      className="border-t border-white/8 bg-[#0A0A0A] px-6 pt-20 pb-12"
    >
      <div className="mx-auto max-w-6xl">
        <div className="grid gap-12 lg:grid-cols-12">
          {/* Brand & Info */}
          <div className="space-y-8 lg:col-span-5">
            <div className="flex items-center gap-3">
              <span className="flex h-9 w-9 items-center justify-center rounded-full border border-[#C6A87C]/40 bg-[#C6A87C]/10 text-[#C6A87C]">
                <Scissors className="h-4 w-4" aria-hidden="true" />
              </span>
              <span className="font-serif text-xl font-semibold tracking-[0.22em] text-[#F5F5F7]">
                AUREO BARBER CLUB
              </span>
            </div>

            <p className="max-w-sm text-sm leading-relaxed text-[#8E8E93]">
              Barbería de autor contemporánea. Precisión técnica, hospitalidad discreta y cuidado
              masculino sin prisas.
            </p>

            <div className="space-y-4 text-sm">
              <div className="flex items-start gap-3">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#C6A87C]" aria-hidden="true" />
                <div>
                  <p className="font-medium text-[#F5F5F7]">Av. Principal 418, Distrito Norte</p>
                  <p className="text-xs text-[#8E8E93]">Estacionamiento privado para clientes</p>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <Clock className="mt-0.5 h-4 w-4 shrink-0 text-[#C6A87C]" aria-hidden="true" />
                <div className="space-y-0.5 text-[#8E8E93] tabular-nums">
                  <p>
                    <span className="text-[#F5F5F7]">Mar – Sáb:</span> 10:00 – 21:00
                  </p>
                  <p>
                    <span className="text-[#F5F5F7]">Domingos:</span> 11:00 – 16:00
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-3">
                <Phone className="h-4 w-4 shrink-0 text-[#C6A87C]" aria-hidden="true" />
                <a
                  href="tel:+525500000000"
                  className="text-[#F5F5F7] transition-colors hover:text-[#C6A87C] tabular-nums"
                >
                  +52 55 4120 8900
                </a>
              </div>
            </div>

            <a
              href="https://instagram.com"
              target="_blank"
              rel="noreferrer"
              className="btn-press inline-flex items-center gap-2.5 rounded-full border border-white/12 bg-[#141414] px-5 py-2.5 text-xs font-medium text-[#F5F5F7] hover:border-[#C6A87C] hover:text-[#C6A87C]"
            >
              <svg
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
                className="h-4 w-4 text-[#C6A87C]"
                aria-hidden="true"
              >
                <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
                <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
                <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
              </svg>
              <span>@aureobarberclub</span>
            </a>
          </div>

          {/* Stylized Dark-Mode Architectural Street Map */}
          <div className="lg:col-span-7">
            <div className="relative h-72 w-full overflow-hidden rounded-2xl border border-white/10 bg-[#141414] sm:h-80">
              <svg
                viewBox="0 0 800 400"
                className="h-full w-full"
                role="img"
                aria-label="Mapa estilizado de ubicación en Av. Principal, Distrito Norte"
              >
                <rect width="800" height="400" fill="#111113" />
                {/* Subtle city blocks */}
                <g stroke="#242428" strokeWidth="1.5" fill="#17171A">
                  <rect x="40" y="30" width="170" height="100" rx="8" />
                  <rect x="240" y="30" width="210" height="100" rx="8" />
                  <rect x="480" y="30" width="280" height="100" rx="8" />
                  <rect x="40" y="160" width="170" height="120" rx="8" />
                  <rect x="240" y="160" width="210" height="120" rx="8" />
                  <rect x="480" y="160" width="280" height="120" rx="8" />
                  <rect x="40" y="310" width="320" height="65" rx="8" />
                  <rect x="390" y="310" width="370" height="65" rx="8" />
                </g>

                {/* Main avenues */}
                <line x1="0" y1="145" x2="800" y2="145" stroke="#2D2D32" strokeWidth="10" />
                <line x1="0" y1="145" x2="800" y2="145" stroke="#C6A87C" strokeOpacity="0.25" strokeWidth="1.5" strokeDasharray="6 6" />
                <line x1="465" y1="0" x2="465" y2="400" stroke="#2D2D32" strokeWidth="8" />
                <line x1="225" y1="0" x2="225" y2="400" stroke="#232327" strokeWidth="6" />

                {/* Street labels */}
                <text x="58" y="139" fill="#8E8E93" fontSize="11" fontFamily="Plus Jakarta Sans, sans-serif" letterSpacing="2">
                  AV. PRINCIPAL · DISTRITO NORTE
                </text>
                <text x="478" y="65" fill="#8E8E93" fontSize="10" fontFamily="Plus Jakarta Sans, sans-serif" letterSpacing="1.5">
                  PASEO DE LOS ROBLES
                </text>

                {/* Location Pin */}
                <g transform="translate(465, 145)">
                  <circle r="28" fill="#C6A87C" fillOpacity="0.12" />
                  <circle r="14" fill="#C6A87C" fillOpacity="0.28" />
                  <circle r="6" fill="#C6A87C" />
                </g>
              </svg>

              <div className="absolute bottom-4 left-4 rounded-xl border border-white/10 bg-[#0A0A0A]/90 px-4 py-2.5 backdrop-blur-md">
                <p className="font-serif text-sm font-semibold text-[#F5F5F7]">AUREO BARBER CLUB</p>
                <p className="text-xs text-[#C6A87C]">Av. Principal 418 · Distrito Norte</p>
              </div>
            </div>
          </div>
        </div>

        <div className="mt-14 flex flex-col items-center justify-between gap-4 border-t border-white/8 pt-8 text-xs text-[#8E8E93] sm:flex-row">
          <p>© {new Date().getFullYear()} AUREO BARBER CLUB. Todos los derechos reservados.</p>
          <p>Dark Luxury &amp; Editorial Grooming</p>
        </div>
      </div>
    </footer>
  );
}
