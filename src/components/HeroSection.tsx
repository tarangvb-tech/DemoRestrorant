import { AANGAN_ASSETS } from '../data/aanganData';
import { SafeImage } from './SafeImage';
import { Reveal } from './Reveal';

export function HeroSection() {
  return (
    <section
      id="home"
      className="relative min-h-[min(100svh,880px)] w-full overflow-hidden bg-[#161616] pt-24 pb-14 md:pt-28 md:pb-16 flex items-center"
    >
      {/* Subtle radial spotlight behind the skillet (no blur filter cost) */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute right-[-6%] top-1/2 -translate-y-1/2 h-[640px] w-[640px]"
        style={{
          background:
            'radial-gradient(circle, rgba(192,177,83,0.065) 0%, rgba(192,177,83,0) 68%)',
        }}
      />

      <div className="relative z-10 mx-auto grid w-full max-w-[1220px] grid-cols-1 items-center gap-10 px-6 md:grid-cols-12 md:gap-8 md:px-10">
        {/* Left stacked serif headline + thin outlined Reservation CTA */}
        <div className="md:col-span-6 lg:col-span-5 text-left">
          <Reveal>
            <h1 className="font-serif text-[clamp(3rem,6.4vw,5.4rem)] leading-[1.03] text-[#f5f4ef] text-balance">
              Welcome
              <br />
              to Aangan
            </h1>
          </Reveal>

          <Reveal delayMs={120}>
            <div className="mt-8 md:mt-10">
              <a
                href="#reservation"
                className="btn-outline-editorial min-w-[180px] px-8 py-3 text-[15px]"
              >
                Reservation
              </a>
            </div>
          </Reveal>
        </div>

        {/* Right sizzling cast-iron skillet seamlessly blended into #161616 */}
        <div className="md:col-span-6 lg:col-span-7 flex justify-center md:justify-end">
          <Reveal delayMs={180} className="w-full max-w-[540px] lg:max-w-[600px]">
            <div className="relative aspect-square w-full overflow-hidden rounded-full">
              <SafeImage
                src={AANGAN_ASSETS.heroPan}
                alt="Sizzling cast-iron pan with charred spiced herb chicken, baby potatoes, and blistered tomatoes scattered with flaky sea salt"
                fallbackTitle="Aangan Signature Skillet"
                loading="eager"
                className="hero-pan-mask h-full w-full object-cover select-none"
              />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 rounded-full"
                style={{
                  background:
                    'radial-gradient(circle at 50% 50%, transparent 50%, rgba(22,22,22,0.55) 66%, #161616 80%)',
                }}
              />
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
