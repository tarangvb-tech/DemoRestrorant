import { useEffect, useRef } from 'react';
import { AANGAN_ASSETS } from '../data/aanganData';
import { computeCloudTransform } from '../utils/restaurantLogic';
import { SafeImage } from './SafeImage';

/**
 * Scroll-driven atmospheric transition:
 * Pure radial-gradient soft white cloud banks (no heavy CSS blur filters)
 * updated directly via DOM refs inside requestAnimationFrame so scrolling
 * triggers zero React re-renders and stays smooth at 60fps.
 */
const CLOUD_PUFF_A =
  'radial-gradient(circle, rgba(255,255,255,0.92) 0%, rgba(248,248,245,0.62) 42%, rgba(255,255,255,0) 72%)';
const CLOUD_PUFF_B =
  'radial-gradient(circle, rgba(248,248,245,0.86) 0%, rgba(242,242,238,0.48) 44%, rgba(255,255,255,0) 74%)';

export function CourtyardTransition() {
  const sectionRef = useRef<HTMLElement>(null);
  const leftCloudRef = useRef<HTMLDivElement>(null);
  const rightCloudRef = useRef<HTMLDivElement>(null);
  const captionRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const applyTransform = (rawProgress: number) => {
      const cloud = computeCloudTransform(rawProgress);
      const effectiveOpacity = Math.max(0.18, cloud.opacity);

      if (leftCloudRef.current) {
        leftCloudRef.current.style.transform = `translate3d(${cloud.leftX * 0.72}%, 0, 0)`;
        leftCloudRef.current.style.opacity = String(effectiveOpacity);
      }
      if (rightCloudRef.current) {
        rightCloudRef.current.style.transform = `translate3d(${cloud.rightX * 0.72}%, 0, 0)`;
        rightCloudRef.current.style.opacity = String(effectiveOpacity);
      }
      if (captionRef.current) {
        captionRef.current.style.opacity = String(cloud.captionOpacity);
        captionRef.current.style.transform = `scale(${cloud.captionScale})`;
      }
      if (sectionRef.current) {
        sectionRef.current.dataset.cloudProgress = rawProgress.toFixed(2);
      }
    };

    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) {
      applyTransform(1);
      return;
    }

    let rafId = 0;
    const update = () => {
      rafId = 0;
      const el = sectionRef.current;
      if (!el) return;
      const rect = el.getBoundingClientRect();
      const vh = window.innerHeight || 800;
      const raw = (vh * 0.92 - rect.top) / (vh * 0.85);
      applyTransform(Math.min(1, Math.max(0, raw)));
    };

    const onScroll = () => {
      if (!rafId) {
        rafId = requestAnimationFrame(update);
      }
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

  return (
    <section
      ref={sectionRef}
      aria-label="Aangan Courtyard Garden"
      data-testid="courtyard-transition"
      data-cloud-progress="0.25"
      className="relative w-full overflow-hidden bg-[#161616]"
    >
      <div className="relative h-[56vh] min-h-[380px] max-h-[620px] w-full overflow-hidden">
        {/* Golden-hour garden dining courtyard */}
        <SafeImage
          src={AANGAN_ASSETS.courtyard}
          alt="Aangan golden-hour outdoor garden courtyard with stone arches, lush bougainvillea vines, and linen-covered dining tables"
          fallbackTitle="Aangan Courtyard"
          className="h-full w-full object-cover object-center"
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
          ref={captionRef}
          className="pointer-events-none absolute inset-0 z-10 flex flex-col items-center justify-center px-6 text-center will-change-transform"
          style={{ opacity: 0.2, transform: 'scale(0.95)' }}
        >
          <p className="font-serif text-[clamp(2rem,4.2vw,3.4rem)] leading-tight text-white drop-shadow-[0_4px_24px_rgba(0,0,0,0.75)]">
            Aangan courtyard
          </p>
        </div>

        {/* Left billowing cloud bank (pure radial gradients — zero blur cost) */}
        <div
          ref={leftCloudRef}
          aria-hidden="true"
          className="pointer-events-none absolute inset-y-0 left-[-14%] z-20 w-[72%] will-change-transform"
          style={{ transform: 'translate3d(0%, 0, 0)', opacity: 0.85 }}
        >
          <div className="cloud-drift-a h-full w-full relative">
            <div
              className="absolute -left-12 bottom-[-22%] h-[96%] w-[96%]"
              style={{ background: CLOUD_PUFF_A }}
            />
            <div
              className="absolute left-[14%] top-[-4%] h-[82%] w-[78%]"
              style={{ background: CLOUD_PUFF_B }}
            />
            <div
              className="absolute left-[38%] bottom-[-6%] h-[78%] w-[68%]"
              style={{ background: CLOUD_PUFF_A }}
            />
          </div>
        </div>

        {/* Right billowing cloud bank (pure radial gradients — zero blur cost) */}
        <div
          ref={rightCloudRef}
          aria-hidden="true"
          className="pointer-events-none absolute inset-y-0 right-[-14%] z-20 w-[72%] will-change-transform"
          style={{ transform: 'translate3d(0%, 0, 0)', opacity: 0.85 }}
        >
          <div className="cloud-drift-b h-full w-full relative">
            <div
              className="absolute -right-12 bottom-[-20%] h-[96%] w-[96%]"
              style={{ background: CLOUD_PUFF_A }}
            />
            <div
              className="absolute right-[14%] top-[-4%] h-[82%] w-[76%]"
              style={{ background: CLOUD_PUFF_B }}
            />
            <div
              className="absolute right-[38%] bottom-[-4%] h-[76%] w-[66%]"
              style={{ background: CLOUD_PUFF_A }}
            />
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
