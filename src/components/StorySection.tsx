import { CalendarClock, Clock3, MapPin } from 'lucide-react';
import { AANGAN_ASSETS, AANGAN_CONTACT } from '../data/aanganData';
import { Reveal } from './Reveal';
import { SafeImage } from './SafeImage';

export function StorySection() {
  return (
    <section
      id="about"
      className="relative w-full bg-[#161616] py-20 md:py-28 spice-dust-bg"
    >
      <div className="mx-auto max-w-[1220px] px-6 md:px-10">
        {/* Top split: story prose left, interior architectural photo right */}
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-14">
          <Reveal className="lg:col-span-5">
            <p className="text-[17px] font-normal text-[#f5f4ef]/85">Discover</p>
            <h2 className="mt-1 font-serif text-[clamp(2.2rem,3.6vw,3.15rem)] leading-[1.1] text-[#f5f4ef] text-balance">
              Our Story
            </h2>
            <p className="mt-6 text-[16px] leading-[1.78] text-[#d5d2c8] max-w-[44ch]">
              Aangan began as a quiet family courtyard built around neem trees, stone
              verandahs, and a wood-fired kitchen. Today it brings together unhurried
              Indian comfort, seasonal harvests, and open-air dining designed to feel
              like evening at a friend&apos;s home.
            </p>
            <p className="mt-4 text-[16px] leading-[1.78] text-[#d5d2c8] max-w-[44ch]">
              From morning griddles beneath filtered sunlight to charcoal-roasted
              dinners under warm lanterns, every table is paced for conversation.
            </p>
            <div className="mt-7">
              <a
                href="#reservation"
                className="inline-block border-b border-[#c0b153] pb-1 text-[15px] font-medium text-[#f5f4ef] hover:text-[#c0b153] transition-colors"
              >
                Reserve your table
              </a>
            </div>
          </Reveal>

          <Reveal delayMs={140} className="lg:col-span-7">
            <div className="relative overflow-hidden bg-[#1d1c18] aspect-[16/10]">
              <SafeImage
                src={AANGAN_ASSETS.interior}
                alt="Aangan restaurant interior with tall steel-framed windows, warm rattan pendant light, timber table, and lush ferns"
                fallbackTitle="Aangan Dining Room"
                className="h-full w-full object-cover transition-transform duration-700 hover:scale-[1.03]"
              />
            </div>
          </Reveal>
        </div>

        {/* Bottom horizontal strip: Address, Opening Hours, Booking Phone */}
        <Reveal delayMs={200} className="mt-16 md:mt-20">
          <div className="story-strip-surface grid grid-cols-1 divide-y divide-[#c0b153]/15 md:grid-cols-3 md:divide-x md:divide-y-0 px-6 py-7 md:px-10 md:py-8">
            <div className="flex items-start gap-4 py-4 md:py-0 md:pr-8">
              <MapPin
                className="mt-0.5 h-6 w-6 shrink-0 text-[#c0b153]"
                strokeWidth={1.6}
                aria-hidden="true"
              />
              <div>
                <h3 className="font-serif text-[20px] leading-snug text-[#f5f4ef]">
                  Locate Us
                </h3>
                <p className="mt-1 text-[14px] leading-relaxed text-[#cbc8be]">
                  {AANGAN_CONTACT.address}
                </p>
              </div>
            </div>

            <div className="flex items-start gap-4 py-4 md:py-0 md:px-8">
              <Clock3
                className="mt-0.5 h-6 w-6 shrink-0 text-[#c0b153]"
                strokeWidth={1.6}
                aria-hidden="true"
              />
              <div>
                <h3 className="font-serif text-[20px] leading-snug text-[#f5f4ef]">
                  Open Hours
                </h3>
                <p className="mt-1 text-[14px] leading-relaxed text-[#cbc8be] tabular-nums">
                  {AANGAN_CONTACT.hours}
                </p>
              </div>
            </div>

            <div className="flex items-start gap-4 py-4 md:py-0 md:pl-8">
              <CalendarClock
                className="mt-0.5 h-6 w-6 shrink-0 text-[#c0b153]"
                strokeWidth={1.6}
                aria-hidden="true"
              />
              <div>
                <h3 className="font-serif text-[20px] leading-snug text-[#f5f4ef]">
                  Reservation
                </h3>
                <a
                  href={`tel:${AANGAN_CONTACT.phone.replace(/\s+/g, '')}`}
                  className="mt-1 inline-block text-[14px] leading-relaxed text-[#cbc8be] tabular-nums hover:text-[#c0b153] transition-colors"
                >
                  {AANGAN_CONTACT.phone}
                </a>
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
