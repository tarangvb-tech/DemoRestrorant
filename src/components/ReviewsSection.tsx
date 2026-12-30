import { useEffect, useState } from 'react';
import { ArrowLeft, ArrowRight, Star } from 'lucide-react';
import { AANGAN_ASSETS, SAMPLE_REVIEWS } from '../data/aanganData';
import { getNextReviewIndex } from '../utils/restaurantLogic';
import { Reveal } from './Reveal';
import { SafeImage } from './SafeImage';

export function ReviewsSection() {
  const [index, setIndex] = useState(0);
  const [visibleCount, setVisibleCount] = useState(() => {
    if (typeof window === 'undefined') return 2;
    return window.innerWidth < 768 ? 1 : 2;
  });

  useEffect(() => {
    const mq = window.matchMedia('(max-width: 767px)');
    const sync = () => {
      const nextVisible = mq.matches ? 1 : 2;
      setVisibleCount(nextVisible);
      setIndex((prev) => Math.min(prev, Math.max(0, SAMPLE_REVIEWS.length - nextVisible)));
    };
    sync();
    mq.addEventListener('change', sync);
    return () => mq.removeEventListener('change', sync);
  }, []);

  const maxStep = Math.max(0, SAMPLE_REVIEWS.length - visibleCount);
  const stepPct = visibleCount === 1 ? 100 : 50;

  const handlePrev = () => {
    setIndex((prev) =>
      getNextReviewIndex(prev, 'prev', SAMPLE_REVIEWS.length, visibleCount)
    );
  };

  const handleNext = () => {
    setIndex((prev) =>
      getNextReviewIndex(prev, 'next', SAMPLE_REVIEWS.length, visibleCount)
    );
  };

  return (
    <section
      aria-labelledby="reviews-heading"
      className="relative w-full overflow-hidden bg-[#161616] py-20 md:py-28 border-t border-white/[0.06]"
    >
      <div className="mx-auto max-w-[1220px] px-6 md:px-10">
        {/* Header with Sample reviews label, arrows, and indicator bars */}
        <div className="mb-12 flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
          <Reveal>
            <p className="text-[17px] text-[#f5f4ef]/85">
              Learn more about{' '}
              <span className="text-[#c0b153]">· Sample reviews</span>
            </p>
            <h2
              id="reviews-heading"
              className="mt-1 font-serif text-[clamp(2.2rem,3.6vw,3.15rem)] leading-[1.1] text-[#f5f4ef]"
            >
              What Our Visitors Say
            </h2>
          </Reveal>

          <Reveal delayMs={100} className="flex items-center gap-4">
            <button
              type="button"
              onClick={handlePrev}
              disabled={index === 0}
              aria-label="Previous review"
              className="inline-flex h-10 w-10 items-center justify-center border border-white/25 text-[#f5f4ef] transition-colors hover:border-[#c0b153] hover:text-[#c0b153] disabled:opacity-35 disabled:cursor-not-allowed cursor-pointer"
            >
              <ArrowLeft className="h-4 w-4" />
            </button>

            <div className="flex items-center gap-1.5" aria-hidden="true">
              {Array.from({ length: maxStep + 1 }).map((_, dotIdx) => (
                <span
                  key={dotIdx}
                  className={`h-[2px] transition-all duration-300 ${
                    dotIdx === index ? 'w-7 bg-[#c0b153]' : 'w-3 bg-white/30'
                  }`}
                />
              ))}
            </div>

            <button
              type="button"
              onClick={handleNext}
              disabled={index >= maxStep}
              aria-label="Next review"
              className="inline-flex h-10 w-10 items-center justify-center border border-white/25 text-[#f5f4ef] transition-colors hover:border-[#c0b153] hover:text-[#c0b153] disabled:opacity-35 disabled:cursor-not-allowed cursor-pointer"
            >
              <ArrowRight className="h-4 w-4" />
            </button>
          </Reveal>
        </div>

        {/* Layout: Static atmospheric courtyard frame + sliding review cards */}
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-12 items-stretch">
          <div className="hidden lg:block lg:col-span-4 relative overflow-hidden bg-[#1d1c18] min-h-[260px]">
            <SafeImage
              src={AANGAN_ASSETS.courtyard}
              alt="Shaded garden foliage and warm courtyard lighting at Aangan"
              fallbackTitle="Aangan Atmosphere"
              className="h-full w-full object-cover object-left"
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/60 via-black/15 to-transparent"
            />
          </div>

          <div className="lg:col-span-8 overflow-hidden">
            <div
              data-testid="reviews-track"
              data-review-index={index}
              className="flex transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)]"
              style={{
                transform: `translate3d(-${index * stepPct}%, 0, 0)`,
              }}
            >
              {SAMPLE_REVIEWS.map((review) => (
                <article
                  key={review.id}
                  className="w-full md:w-1/2 shrink-0 px-0 md:px-3 first:md:pl-0 last:md:pr-0"
                >
                  <div className="flex h-full min-h-[250px] flex-col justify-between border border-white/10 bg-[#1e1d19] p-7">
                    <div>
                      <div className="flex items-center justify-between gap-3">
                        <h3 className="font-serif text-[20px] text-[#f5f4ef]">
                          {review.author}
                        </h3>
                        <div
                          className="flex items-center gap-0.5 shrink-0"
                          aria-label={`${review.rating} out of 5 stars`}
                        >
                          {Array.from({ length: 5 }).map((_, starIdx) => (
                            <Star
                              key={starIdx}
                              className={`h-3.5 w-3.5 ${
                                starIdx < review.rating
                                  ? 'fill-[#c0b153] text-[#c0b153]'
                                  : 'text-white/25'
                              }`}
                              aria-hidden="true"
                            />
                          ))}
                        </div>
                      </div>
                      <p className="mt-5 text-[15px] leading-[1.72] text-[#d2cfc5]">
                        &ldquo;{review.text}&rdquo;
                      </p>
                    </div>

                    <p className="mt-6 text-xs text-[#a6a398]">
                      {review.visitLabel}
                    </p>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
