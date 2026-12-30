import { useEffect, useRef, useState } from 'react';
import { AANGAN_ASSETS } from '../data/aanganData';
import { computeCloudTransform } from '../utils/restaurantLogic';
import { SafeImage } from './SafeImage';

/**
 * Scroll-driven atmospheric transition:
 * Billowing soft white clouds drift gently and part left/right as the visitor scrolls,
 * revealing the golden-hour Aangan garden courtyard photo beneath.
 */
export function CourtyardTransition() {
  const sectionRef = useRef<HTMLElement>(null);
  const [progress, setProgress] = useState(0.25);

  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) {
      setProgress(1);
      return;
    }

    let rafId = 0;
    const update = () => {
      const el = sectionRef.current;
      if (!el) return;
      const rect = el.getBoundingClientRect();
      const vh = window.innerHeight || 800;
      // 0 when section top enters near bottom of viewport, 1 when centered/passed midpoint
      const raw = (vh * 0.92 - rect.top) / (vh * 0.85);
      setProgress(Math.min(1, Math.max(0, raw)));
    };

    const onScroll = () => {
      if (rafId) cancelAnimationFrame(rafId);
      rafId = requestAnimationFrame(update);
    };

    update();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll, { passive: true });
    return () => {
      if (rafId) cancelAnimationFrame(rafId);
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
    };
  }, []);

  const cloud = computeCloudTransform(progress);

  // Keep delicate outer wisps visible until fully scrolled past for cinematic depth
  const effectiveOpacity = Math.max(0.18, cloud.opacity);

  return (
    <section
      ref={sectionRef}
      aria-label="Aangan Courtyard Garden"
      data-testid="courtyard-transition"
      data-cloud-progress={progress.toFixed(2)}
      className="relative w-full overflow-hidden bg-[#161616]"
    >
      <div className="relative h-[56vh] min-h-[380px] max-h-[620px] w-full overflow-hidden">
        {/* Golden-hour garden dining courtyard */}
        <SafeImage
          src={AANGAN_ASSETS.courtyard}
          alt="Aangan golden-hour outdoor garden courtyard with stone arches, lush bougainvillea vines, and linen-covered dining tables"
          fallbackTitle="Aangan Courtyard"
          className="h-full w-full object-cover object-center transition-transform duration-700"
        />

        {/* Subtle warm-dark vignette so top/bottom merge smoothly into #161616 */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 z-10 bg-gradient-to-b from-[#161616] via-transparent to-[#161616]"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-black/26"
        />

        {/* Centered serif caption revealed as clouds part */}
        <div
          className="pointer-events-none absolute inset-0 z-10 flex flex-col items-center justify-center px-6 text-center"
          style={{
            opacity: cloud.captionOpacity,
            transform: `scale(${cloud.captionScale})`,
          }}
        >
          <p className="font-serif text-[clamp(2rem,4.2vw,3.4rem)] leading-tight text-white drop-shadow-[0_4px_24px_rgba(0,0,0,0.75)]">
            Aangan courtyard
          </p>
        </div>

        {/* Left billowing cloud bank */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-y-0 left-[-14%] z-20 w-[68%] transition-transform duration-150 ease-out will-change-transform"
          style={{
            transform: `translate3d(${cloud.leftX * 0.72}%, 0, 0)`,
            opacity: effectiveOpacity,
          }}
        >
          <div className="cloud-drift-a h-full w-full relative">
            <div className="absolute -left-10 bottom-[-14%] h-[78%] w-[88%] rounded-full bg-white/95 blur-[38px]" />
            <div className="absolute left-[16%] top-[10%] h-[58%] w-[62%] rounded-full bg-[#f8f8f5]/92 blur-[42px]" />
            <div className="absolute left-[42%] bottom-[8%] h-[54%] w-[52%] rounded-full bg-white/88 blur-[36px]" />
            <div className="absolute left-[-8%] top-[-8%] h-[50%] w-[56%] rounded-full bg-[#f2f2ee]/76 blur-[44px]" />
          </div>
        </div>

        {/* Right billowing cloud bank */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-y-0 right-[-14%] z-20 w-[68%] transition-transform duration-150 ease-out will-change-transform"
          style={{
            transform: `translate3d(${cloud.rightX * 0.72}%, 0, 0)`,
            opacity: effectiveOpacity,
          }}
        >
          <div className="cloud-drift-b h-full w-full relative">
            <div className="absolute -right-8 bottom-[-12%] h-[80%] w-[86%] rounded-full bg-white/95 blur-[40px]" />
            <div className="absolute right-[16%] top-[10%] h-[58%] w-[60%] rounded-full bg-[#f8f8f5]/90 blur-[44px]" />
            <div className="absolute right-[40%] bottom-[10%] h-[54%] w-[50%] rounded-full bg-white/86 blur-[36px]" />
            <div className="absolute right-[-6%] top-[-8%] h-[52%] w-[54%] rounded-full bg-[#f2f2ee]/78 blur-[46px]" />
          </div>
        </div>

        {/* Top soft scrim over clouds so the hero boundary melts seamlessly */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 top-0 z-30 h-20 bg-gradient-to-b from-[#161616] to-transparent"
        />
      </div>
    </section>
  );
}
