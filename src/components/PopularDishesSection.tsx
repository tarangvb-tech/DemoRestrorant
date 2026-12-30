import { POPULAR_DISHES } from '../data/aanganData';
import { formatRupees } from '../utils/restaurantLogic';
import { Reveal } from './Reveal';
import { SafeImage } from './SafeImage';
import { VegMark } from './VegMark';

export function PopularDishesSection() {
  return (
    <section
      aria-labelledby="popular-dishes-heading"
      className="relative w-full bg-[#161616] py-20 md:py-28 border-t border-white/[0.06]"
    >
      <div className="mx-auto max-w-[1220px] px-6 md:px-10">
        <Reveal className="mb-12 md:mb-14">
          <p className="text-[17px] text-[#f5f4ef]/85">Discover</p>
          <h2
            id="popular-dishes-heading"
            className="mt-1 font-serif text-[clamp(2.2rem,3.6vw,3.15rem)] leading-[1.1] text-[#f5f4ef]"
          >
            Our Popular Dishes
          </h2>
        </Reveal>

        <div className="grid grid-cols-1 gap-10 md:grid-cols-3 md:gap-8">
          {POPULAR_DISHES.map((dish, idx) => (
            <Reveal key={dish.id} delayMs={idx * 90}>
              <article className="group flex h-full flex-col">
                <div className="relative aspect-[4/3] w-full overflow-hidden bg-[#1e1d19]">
                  <SafeImage
                    src={dish.image}
                    alt={dish.imageAlt}
                    fallbackTitle={dish.name}
                    className={`h-full w-full object-cover ${dish.imagePosition} transition-transform duration-700 ease-out group-hover:scale-[1.04]`}
                  />
                </div>

                <div className="mt-5 flex items-baseline justify-between gap-3">
                  <div className="flex items-center gap-2.5 min-w-0">
                    <VegMark diet={dish.diet} />
                    <h3 className="font-serif text-[22px] leading-snug text-[#f5f4ef] truncate">
                      {dish.name}
                    </h3>
                  </div>
                  <span className="shrink-0 text-[15px] font-medium text-[#c0b153] tabular-nums">
                    {formatRupees(dish.price)}
                  </span>
                </div>

                <p className="mt-2.5 text-[14px] md:text-[15px] leading-[1.65] text-[#c2bfb4]">
                  {dish.description}
                </p>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
