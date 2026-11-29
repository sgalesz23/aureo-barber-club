import { ArrowUpRight, Clock, Compass, MapPin, MessageCircle, Phone } from 'lucide-react';
import { GR_BUSINESS } from '../data/grStudiosData';

const MAP_QUERY = encodeURIComponent(GR_BUSINESS.mapQuery);
const GOOGLE_MAPS_EMBED = `https://www.google.com/maps?q=${MAP_QUERY}&output=embed`;
const GOOGLE_MAPS_LINK = `https://www.google.com/maps/search/?api=1&query=${MAP_QUERY}`;

export function LocationSection() {
  return (
    <section
      id="ubicacion"
      className="relative z-10 border-t border-white/10 bg-[#070707] px-4 py-24 sm:px-8 sm:py-32"
    >
      <div className="mx-auto max-w-7xl">
        <div className="mb-12">
          <h2 className="font-serif text-3xl font-semibold tracking-[-0.02em] text-[#FFFFFF] sm:text-5xl">
            Encuéntranos en <span className="italic text-[#D4AF37]">El Viñedo</span>
          </h2>
        </div>

        <div className="grid gap-10 lg:grid-cols-12 lg:items-stretch">
          <div className="flex flex-col justify-between gap-4 lg:col-span-5">
            <div className="space-y-4">
              <div className="flex items-start gap-4 rounded-3xl border border-white/12 bg-[#121214] p-6">
                <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-[#D4AF37]/15 text-[#D4AF37]">
                  <MapPin className="h-5 w-5" aria-hidden="true" />
                </span>
                <div>
                  <h3 className="text-sm font-semibold text-[#FFFFFF]">Dirección exacta</h3>
                  <p className="mt-1 text-sm leading-relaxed text-[#E4E4E7]">
                    {GR_BUSINESS.addressLine1}
                    <br />
                    <span className="text-[#A1A1AA]">{GR_BUSINESS.addressNote}</span>
                    <br />
                    {GR_BUSINESS.city}
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-4 rounded-3xl border border-white/12 bg-[#121214] p-6">
                <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-[#D4AF37]/15 text-[#D4AF37]">
                  <Phone className="h-5 w-5" aria-hidden="true" />
                </span>
                <div>
                  <h3 className="text-sm font-semibold text-[#FFFFFF]">Teléfono &amp; Horario</h3>
                  <a
                    href={GR_BUSINESS.phoneHref}
                    className="mt-1 inline-block font-mono text-sm font-semibold text-[#D4AF37] hover:underline tabular-nums"
                  >
                    {GR_BUSINESS.phoneDisplay}
                  </a>
                  <p className="mt-1 flex items-center gap-1.5 text-xs text-[#A1A1AA] tabular-nums">
                    <Clock className="h-3.5 w-3.5 text-[#D4AF37]" aria-hidden="true" />
                    {GR_BUSINESS.hours}
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-4 rounded-3xl border border-white/12 bg-[#121214] p-6">
                <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-white/10 text-[#FFFFFF]">
                  <Compass className="h-5 w-5 text-[#D4AF37]" aria-hidden="true" />
                </span>
                <div>
                  <h3 className="text-sm font-semibold text-[#FFFFFF]">Puntos de referencia</h3>
                  <div className="mt-2.5 flex flex-wrap gap-2">
                    {[
                      'C.C. Caissa',
                      'Carnicería La Victoriana',
                      'Av. 106 El Viñedo',
                    ].map((landmark) => (
                      <span
                        key={landmark}
                        className="rounded-full border border-white/12 bg-[#070707] px-3 py-1 text-xs font-medium text-[#E4E4E7]"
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
                className="btn-press btn-gold inline-flex flex-1 items-center justify-center gap-2 rounded-full px-5 py-3.5 text-xs font-bold text-[#070707]"
              >
                <span>Cómo llegar</span>
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </a>

              <a
                href={GR_BUSINESS.whatsappUrl}
                target="_blank"
                rel="noreferrer"
                className="btn-press inline-flex flex-1 items-center justify-center gap-2 rounded-full border border-white/20 bg-[#121214] px-5 py-3.5 text-xs font-semibold text-[#FFFFFF] hover:border-[#D4AF37] hover:text-[#D4AF37]"
              >
                <MessageCircle className="h-4 w-4 text-[#D4AF37]" aria-hidden="true" />
                <span>WhatsApp Directo</span>
              </a>
            </div>
          </div>

          <div className="lg:col-span-7">
            <div className="relative h-80 w-full overflow-hidden rounded-[2rem] border border-[#D4AF37]/25 bg-[#121214] shadow-2xl lg:h-full lg:min-h-[430px]">
              <iframe
                title="Ubicación de GR Studios Barbería en C.C. Caissa, El Viñedo, Valencia"
                src={GOOGLE_MAPS_EMBED}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                className="h-full w-full border-0 grayscale-[30%] contrast-[1.08]"
                allowFullScreen
              />

              <div className="pointer-events-none absolute top-4 left-4 rounded-2xl border border-[#D4AF37]/35 bg-[#070707]/92 px-4 py-2.5 shadow-xl backdrop-blur-md">
                <p className="font-serif text-sm font-semibold text-[#FFFFFF]">
                  {GR_BUSINESS.brand}
                </p>
                <p className="text-xs text-[#D4AF37]">
                  {GR_BUSINESS.addressLine1} · Valencia
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
