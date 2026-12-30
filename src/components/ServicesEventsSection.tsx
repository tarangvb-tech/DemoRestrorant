import { useState } from 'react';
import { CalendarDays, MapPinHouse, Soup } from 'lucide-react';
import { SERVICES, type ServiceId } from '../data/aanganData';
import { Reveal } from './Reveal';
import { SafeImage } from './SafeImage';

function ServiceIcon({ id, className }: { id: ServiceId; className?: string }) {
  if (id === 'events') return <CalendarDays className={className} strokeWidth={1.6} />;
  if (id === 'special-menus') return <Soup className={className} strokeWidth={1.6} />;
  return <MapPinHouse className={className} strokeWidth={1.6} />;
}

export function ServicesEventsSection() {
  const [activeId, setActiveId] = useState<ServiceId>('events');
  const activeService = SERVICES.find((s) => s.id === activeId) ?? SERVICES[0];

  return (
    <section
      id="events"
      className="relative w-full bg-[#161616] py-20 md:py-28 border-t border-white/[0.06] spice-dust-bg"
    >
      <div className="mx-auto max-w-[1220px] px-6 md:px-10">
        {/* Top Row: Heading left, 3 clickable service icon buttons right */}
        <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12">
          <Reveal className="lg:col-span-5">
            <p className="text-[17px] text-[#f5f4ef]/85">What we offer</p>
            <h2 className="mt-1 font-serif text-[clamp(2.2rem,3.6vw,3.15rem)] leading-[1.1] text-[#f5f4ef]">
              Our Great Services
            </h2>
            <p className="mt-4 text-[15px] leading-[1.7] text-[#c8c5ba] max-w-[40ch]">
              The courtyard sets the stage for more than dinner alone — live evenings,
              seasonal tasting tables, and thoughtful home delivery.
            </p>
          </Reveal>

          <Reveal delayMs={100} className="lg:col-span-7">
            <div
              role="tablist"
              aria-label="Aangan services"
              className="grid grid-cols-3 gap-4 sm:gap-8"
            >
              {SERVICES.map((service) => {
                const selected = service.id === activeId;
                return (
                  <button
                    key={service.id}
                    type="button"
                    role="tab"
                    aria-selected={selected}
                    onClick={() => setActiveId(service.id)}
                    className="group flex flex-col items-center gap-3 py-2 text-center cursor-pointer focus-visible:outline-2 focus-visible:outline-[#c0b153]"
                  >
                    <span
                      className={`inline-flex h-16 w-16 sm:h-[72px] sm:w-[72px] items-center justify-center rounded-full border transition-all duration-200 ${
                        selected
                          ? 'border-[#c0b153] bg-[#c0b153]/18 text-[#d6c86b] shadow-[0_0_24px_rgba(192,177,83,0.22)]'
                          : 'border-[#c0b153]/45 bg-transparent text-[#c0b153] group-hover:border-[#c0b153] group-hover:bg-[#c0b153]/10'
                      }`}
                    >
                      <ServiceIcon id={service.id} className="h-7 w-7 sm:h-8 sm:w-8" />
                    </span>
                    <span
                      className={`text-[14px] sm:text-[16px] font-medium transition-colors whitespace-nowrap ${
                        selected
                          ? 'text-[#f5f4ef]'
                          : 'text-[#b8b5aa] group-hover:text-[#f5f4ef]'
                      }`}
                    >
                      {service.label}
                    </span>
                  </button>
                );
              })}
            </div>
          </Reveal>
        </div>

        {/* Featured Upcoming Events / Active Service Box */}
        <Reveal delayMs={160} className="mt-14 md:mt-16">
          <div
            role="tabpanel"
            aria-label={activeService.title}
            className="grid grid-cols-1 overflow-hidden border border-white/10 bg-[#1d1c18] lg:grid-cols-12"
          >
            <div className="flex flex-col justify-between p-8 md:p-11 lg:col-span-6 lg:p-12">
              <div>
                <p className="text-[16px] text-[#f5f4ef]/80">{activeService.kicker}</p>
                <h3 className="mt-1 font-serif text-[clamp(1.9rem,3vw,2.75rem)] leading-[1.15] text-[#f5f4ef]">
                  {activeService.title}
                </h3>
                <p className="mt-5 text-[15px] md:text-[16px] leading-[1.75] text-[#cbc8be] max-w-[46ch]">
                  {activeService.description}
                </p>
              </div>

              <div className="mt-10 pt-6 border-t border-white/10">
                <div className="flex flex-wrap items-baseline gap-x-4 gap-y-1">
                  <span className="font-serif text-[22px] text-[#f5f4ef]">
                    {activeService.highlightTitle}
                  </span>
                  <span className="text-[14px] text-[#c0b153] tabular-nums">
                    {activeService.highlightMeta}
                  </span>
                </div>
                <p className="mt-1.5 text-[13px] text-[#a9a69b]">
                  {activeService.highlightSubnote}
                </p>
              </div>
            </div>

            <div className="relative min-h-[280px] lg:col-span-6 lg:min-h-[380px] bg-[#141411]">
              <SafeImage
                key={activeService.id}
                src={activeService.image}
                alt={activeService.imageAlt}
                fallbackTitle={activeService.title}
                className={`h-full w-full object-cover ${activeService.imagePosition} transition-opacity duration-500`}
              />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/35 via-transparent to-transparent lg:bg-gradient-to-r lg:from-[#1d1c18]/45 lg:via-transparent lg:to-transparent"
              />
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
