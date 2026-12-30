import { MENU_CATEGORIES, type MenuCategoryId } from '../data/aanganData';
import { Reveal } from './Reveal';
import { SafeImage } from './SafeImage';

interface MenuSectionProps {
  onOpenMenu: (categoryId: MenuCategoryId) => void;
}

export function MenuSection({ onOpenMenu }: MenuSectionProps) {
  return (
    <section
      id="menu"
      className="relative w-full bg-[#161616] py-20 md:py-28 border-t border-white/[0.06] spice-dust-bg"
    >
      <div className="mx-auto max-w-[1220px] px-6 md:px-10">
        {/* Split header matching reference video */}
        <div className="grid grid-cols-1 items-end gap-6 pb-16 md:grid-cols-12 md:pb-24">
          <Reveal className="md:col-span-6">
            <p className="text-[17px] text-[#f5f4ef]/85">Discover</p>
            <h2 className="mt-1 font-serif text-[clamp(2.2rem,3.6vw,3.15rem)] leading-[1.1] text-[#f5f4ef]">
              Our Menu
            </h2>
          </Reveal>
          <Reveal delayMs={100} className="md:col-span-6 md:pl-8">
            <p className="text-[15px] md:text-[16px] leading-[1.75] text-[#c8c5ba] max-w-[48ch]">
              Our kitchen spends months tasting heirloom spices, seasonal produce, and
              regional staples to compose three thoughtful menus across the day — so
              every guest finds a favourite plate at Aangan.
            </p>
          </Reveal>
        </div>

        {/* Alternating round plate rows: Breakfast (L), Snacks (R), Dinner (L) */}
        <div className="space-y-20 md:space-y-28">
          {MENU_CATEGORIES.map((category, index) => {
            const isLeft = category.imageSide === 'left';
            return (
              <div
                key={category.id}
                className="grid grid-cols-1 items-center gap-10 md:grid-cols-12 md:gap-12"
              >
                {/* Round Plate Image */}
                <Reveal
                  delayMs={index * 60}
                  className={`md:col-span-6 flex justify-center ${
                    isLeft ? 'md:order-1 md:justify-start' : 'md:order-2 md:justify-end'
                  }`}
                >
                  <button
                    type="button"
                    onClick={() => onOpenMenu(category.id)}
                    aria-label={`View ${category.title} menu`}
                    className="group relative aspect-square w-full max-w-[340px] md:max-w-[400px] lg:max-w-[430px] overflow-hidden rounded-full bg-[#161616] focus-visible:outline-2 focus-visible:outline-[#c0b153]"
                  >
                    <SafeImage
                      src={category.image}
                      alt={category.imageAlt}
                      fallbackTitle={category.title}
                      className="plate-blend-mask h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.04]"
                    />
                  </button>
                </Reveal>

                {/* Copy + View Menu outlined button */}
                <Reveal
                  delayMs={index * 60 + 100}
                  className={`md:col-span-6 ${
                    isLeft
                      ? 'md:order-2 md:pl-8 lg:pl-14'
                      : 'md:order-1 md:pr-8 lg:pr-14'
                  }`}
                >
                  <p className="text-[13px] tracking-[0.08em] text-[#c0b153] tabular-nums">
                    {category.servingTime}
                  </p>
                  <h3 className="mt-2 font-serif text-[clamp(1.75rem,2.6vw,2.35rem)] leading-[1.2] text-[#f5f4ef]">
                    {category.title}
                  </h3>
                  <p className="mt-3 text-[15px] md:text-[16px] leading-[1.72] text-[#cbc8be] max-w-[40ch]">
                    {category.description}
                  </p>
                  <div className="mt-7">
                    <button
                      type="button"
                      onClick={() => onOpenMenu(category.id)}
                      className="btn-outline-editorial min-w-[168px] px-7 py-2.5 text-[15px] cursor-pointer"
                    >
                      View Menu
                    </button>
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
