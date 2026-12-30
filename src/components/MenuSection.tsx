import { ArrowUpRight } from 'lucide-react';
import { MENU_CATEGORIES, type MenuCategoryId } from '../data/aanganData';
import { formatRupees } from '../utils/restaurantLogic';
import { Reveal } from './Reveal';
import { SafeImage } from './SafeImage';
import { VegMark } from './VegMark';

interface MenuSectionProps {
  onOpenMenu: (categoryId: MenuCategoryId) => void;
}

export function MenuSection({ onOpenMenu }: MenuSectionProps) {
  return (
    <section
      id="menu"
      className="relative w-full bg-[#161616] py-22 md:py-30 border-t border-white/[0.06] spice-dust-bg"
    >
      <div className="mx-auto max-w-[1220px] px-6 md:px-10">
        {/* Split Editorial Header */}
        <div className="grid grid-cols-1 items-end gap-6 pb-16 md:grid-cols-12 md:pb-24 border-b border-white/[0.08]">
          <Reveal className="md:col-span-6">
            <p className="text-[16px] text-[#c0b153] tracking-[0.04em]">Discover</p>
            <h2 className="mt-1 font-serif text-[clamp(2.35rem,3.9vw,3.35rem)] leading-[1.08] text-[#f5f4ef]">
              Our Menu
            </h2>
          </Reveal>
          <Reveal delayMs={90} className="md:col-span-6 md:pl-8">
            <p className="text-[15px] md:text-[16px] leading-[1.78] text-[#c8c5ba] max-w-[48ch]">
              Three thoughtful chapters across the day — shaped by heirloom spices,
              seasonal courtyard produce, and slow charcoal fire. Preview our house
              favourites below or open each menu in full.
            </p>
          </Reveal>
        </div>

        {/* Alternating Round Plate Chapters: Breakfast (L), Snacks (R), Dinner (L) */}
        <div className="divide-y divide-white/[0.07]">
          {MENU_CATEGORIES.map((category, index) => {
            const isLeft = category.imageSide === 'left';
            const previewDishes = category.dishes.slice(0, 3);
            const chapterNo = String(index + 1).padStart(2, '0');

            return (
              <div
                key={category.id}
                className="grid grid-cols-1 items-center gap-12 py-16 md:grid-cols-12 md:gap-14 md:py-24"
              >
                {/* Round Plate Showcase with subtle porcelain hairline halo */}
                <Reveal
                  delayMs={index * 40}
                  className={`md:col-span-6 flex justify-center ${
                    isLeft ? 'md:order-1 md:justify-start' : 'md:order-2 md:justify-end'
                  }`}
                >
                  <button
                    type="button"
                    onClick={() => onOpenMenu(category.id)}
                    aria-label={`View ${category.title} menu`}
                    className="group relative flex aspect-square w-full max-w-[340px] md:max-w-[410px] lg:max-w-[440px] items-center justify-center rounded-full p-4 md:p-5 cursor-pointer focus-visible:outline-2 focus-visible:outline-[#c0b153]"
                  >
                    {/* Outer fine hairline orbit ring */}
                    <span
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-0 rounded-full border border-[#c0b153]/22 transition-transform duration-700 ease-out group-hover:scale-[1.03] group-hover:border-[#c0b153]/48"
                    />
                    {/* Subtle inner dashed halo */}
                    <span
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-2.5 rounded-full border border-dashed border-white/10 transition-opacity duration-500 group-hover:border-[#c0b153]/28"
                    />

                    <div className="relative h-full w-full overflow-hidden rounded-full bg-[#161616]">
                      <SafeImage
                        src={category.image}
                        alt={category.imageAlt}
                        fallbackTitle={category.title}
                        className="plate-blend-mask h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.05]"
                      />
                    </div>
                  </button>
                </Reveal>

                {/* Editorial Chapter Details + 3 Signature Dish Previews */}
                <Reveal
                  delayMs={index * 40 + 80}
                  className={`md:col-span-6 ${
                    isLeft
                      ? 'md:order-2 md:pl-4 lg:pl-10'
                      : 'md:order-1 md:pr-4 lg:pr-10'
                  }`}
                >
                  <div className="flex items-center gap-3 text-[13px] tracking-[0.08em] text-[#c0b153] tabular-nums">
                    <span className="font-serif text-[16px] text-[#d6c86b]">
                      {chapterNo}
                    </span>
                    <span aria-hidden="true" className="h-px w-8 bg-[#c0b153]/45" />
                    <span>{category.servingTime}</span>
                    <span aria-hidden="true" className="text-white/30">
                      ·
                    </span>
                    <span className="text-[#b8b5aa]">
                      {category.dishes.length} dishes
                    </span>
                  </div>

                  <h3 className="mt-3 font-serif text-[clamp(2rem,3vw,2.65rem)] leading-[1.14] text-[#f5f4ef]">
                    {category.title}
                  </h3>
                  <p className="mt-3 text-[15px] md:text-[16px] leading-[1.72] text-[#cbc8be] max-w-[46ch]">
                    {category.description}
                  </p>

                  {/* Curated Inline Dish Preview List with dotted price leaders */}
                  <ul className="mt-7 space-y-3.5 border-t border-white/10 pt-6">
                    {previewDishes.map((dish) => (
                      <li key={dish.id} className="group/dish">
                        <div className="flex items-baseline gap-2.5">
                          <span className="translate-y-[1px]">
                            <VegMark diet={dish.diet} />
                          </span>
                          <span className="font-serif text-[17px] leading-snug text-[#f5f4ef] group-hover/dish:text-[#d6c86b] transition-colors">
                            {dish.name}
                          </span>
                          <span
                            aria-hidden="true"
                            className="flex-1 border-b border-dotted border-white/20 mb-1 min-w-[16px]"
                          />
                          <span className="shrink-0 text-[14px] font-medium text-[#c0b153] tabular-nums">
                            {formatRupees(dish.price)}
                          </span>
                        </div>
                      </li>
                    ))}
                  </ul>

                  <div className="mt-8 flex flex-wrap items-center gap-5">
                    <button
                      type="button"
                      onClick={() => onOpenMenu(category.id)}
                      className="btn-outline-editorial gap-2 min-w-[180px] px-7 py-2.5 text-[15px] cursor-pointer group/btn"
                    >
                      <span>View Menu</span>
                      <ArrowUpRight
                        className="h-4 w-4 text-[#c0b153] transition-transform duration-200 group-hover/btn:translate-x-0.5 group-hover/btn:-translate-y-0.5"
                        aria-hidden="true"
                      />
                    </button>
                    <span className="text-xs text-[#9e9b90]">
                      +{category.dishes.length - previewDishes.length} more plates inside
                    </span>
                  </div>
                </Reveal>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
