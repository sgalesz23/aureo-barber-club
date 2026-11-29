import { ArrowUpRight, Clock, Compass, MapPin, MessageCircle, Phone } from 'lucide-react';

const MAP_QUERY = encodeURIComponent('Av. Presidente Masaryk 418, Polanco, Ciudad de México');
const GOOGLE_MAPS_EMBED = `https://www.google.com/maps?q=${MAP_QUERY}&output=embed`;
const GOOGLE_MAPS_LINK = `https://www.google.com/maps/search/?api=1&query=${MAP_QUERY}`;

export function LocationSection() {
  return (
    <section
      id="ubicacion"
      className="relative z-10 border-t border-[#F3E9D2]/10 bg-[#0B1914] px-4 py-24 sm:px-8 sm:py-32"
    >
      <div className="mx-auto max-w-7xl">
        <div className="mb-12">
          <h2 className="font-serif text-3xl font-light tracking-[-0.02em] text-[#FAF8F5] sm:text-5xl">
            En el corazón de{' '}
            <span className="italic font-normal text-[#E85D3F]">Polanco</span>
          </h2>
        </div>

        {/* 12-column split inspired by Paulina Mar's #ubicacion */}
        <div className="grid gap-10 lg:grid-cols-12 lg:items-stretch">
          {/* Left 5 columns: 3 rounded contact/info cards + 2 action pills */}
          <div className="flex flex-col justify-between gap-4 lg:col-span-5">
            <div className="space-y-4">
              <div className="flex items-start gap-4 rounded-3xl border border-[#F3E9D2]/12 bg-[#13261F]/85 p-6">
                <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-[#E85D3F]/15 text-[#E85D3F]">
                  <MapPin className="h-5 w-5" aria-hidden="true" />
                </span>
                <div>
                  <h3 className="text-sm font-semibold text-[#FAF8F5]">Dirección</h3>
                  <p className="mt-1 text-sm leading-relaxed text-[#9DB2A8]">
                    Av. Presidente Masaryk 418
                    <br />
                    Polanco, Miguel Hidalgo
                    <br />
                    Ciudad de México
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-4 rounded-3xl border border-[#F3E9D2]/12 bg-[#13261F]/85 p-6">
                <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-[#34D399]/15 text-[#34D399]">
                  <Phone className="h-5 w-5" aria-hidden="true" />
                </span>
                <div>
                  <h3 className="text-sm font-semibold text-[#FAF8F5]">Teléfonos &amp; Horarios</h3>
                  <p className="mt-1 text-sm text-[#FAF8F5] tabular-nums">+52 55 4120 8900</p>
                  <p className="mt-1 flex items-center gap-1.5 text-xs text-[#9DB2A8] tabular-nums">
                    <Clock className="h-3.5 w-3.5 text-[#E85D3F]" aria-hidden="true" />
                    Mar – Sáb 10:00–21:00 · Dom 11:00–16:00
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-4 rounded-3xl border border-[#F3E9D2]/12 bg-[#13261F]/85 p-6">
                <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-[#F3E9D2]/15 text-[#F3E9D2]">
                  <Compass className="h-5 w-5" aria-hidden="true" />
                </span>
                <div>
                  <h3 className="text-sm font-semibold text-[#FAF8F5]">Muy cerca de</h3>
                  <div className="mt-2.5 flex flex-wrap gap-2">
                    {['Parque Lincoln', 'Av. Horacio', 'Metro Polanco'].map((landmark) => (
                      <span
                        key={landmark}
                        className="rounded-full border border-[#F3E9D2]/15 bg-[#0B1914] px-3 py-1 text-xs font-medium text-[#F3E9D2]"
                      >
                        {landmark}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </div>

            <div className="mt-2 flex flex-wrap gap-3">
              <a
                href={GOOGLE_MAPS_LINK}
                target="_blank"
                rel="noreferrer"
                className="btn-press btn-terracotta inline-flex flex-1 items-center justify-center gap-2 rounded-full px-5 py-3.5 text-xs font-semibold text-[#FAF8F5]"
              >
                <span>Cómo llegar</span>
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </a>

              <a
                href="https://wa.me/525541208900"
                target="_blank"
                rel="noreferrer"
                className="btn-press inline-flex flex-1 items-center justify-center gap-2 rounded-full border border-[#F3E9D2]/22 bg-[#13261F] px-5 py-3.5 text-xs font-semibold text-[#F3E9D2] hover:border-[#E85D3F]"
              >
                <MessageCircle className="h-4 w-4 text-[#34D399]" aria-hidden="true" />
                <span>Escribir por WhatsApp</span>
              </a>
            </div>
          </div>

          {/* Right 7 columns: Real Embedded Google Maps */}
          <div className="lg:col-span-7">
            <div className="relative h-80 w-full overflow-hidden rounded-[2rem] border border-[#F3E9D2]/15 bg-[#13261F] shadow-2xl lg:h-full lg:min-h-[430px]">
              <iframe
                title="Ubicación real de AUREO Barber Club en Google Maps"
                src={GOOGLE_MAPS_EMBED}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                className="h-full w-full border-0 grayscale-[25%] contrast-[1.06]"
                allowFullScreen
              />

              <div className="pointer-events-none absolute top-4 left-4 rounded-2xl border border-[#F3E9D2]/20 bg-[#0B1914]/90 px-4 py-2.5 shadow-xl backdrop-blur-md">
                <p className="font-serif text-sm font-semibold text-[#FAF8F5]">AUREO Barber Club</p>
                <p className="text-xs text-[#E85D3F]">Av. Presidente Masaryk 418 · Polanco</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
