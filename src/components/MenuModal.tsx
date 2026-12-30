import { useEffect, useRef, useState } from 'react';
import { X } from 'lucide-react';
import { MENU_CATEGORIES, type MenuCategoryId } from '../data/aanganData';
import { filterDishesByDiet, formatRupees } from '../utils/restaurantLogic';
import { SafeImage } from './SafeImage';
import { VegMark } from './VegMark';

type DietFilter = 'all' | 'veg' | 'non-veg';

interface MenuModalProps {
  activeCategoryId: MenuCategoryId | null;
  onSelectCategory: (categoryId: MenuCategoryId) => void;
  onClose: () => void;
}

const DIET_OPTIONS: { id: DietFilter; label: string }[] = [
  { id: 'all', label: 'All' },
  { id: 'veg', label: 'Veg' },
  { id: 'non-veg', label: 'Non-veg' },
];

export function MenuModal({
  activeCategoryId,
  onSelectCategory,
  onClose,
}: MenuModalProps) {
  const closeButtonRef = useRef<HTMLButtonElement>(null);
  const [dietFilter, setDietFilter] = useState<DietFilter>('all');

  useEffect(() => {
    if (!activeCategoryId) return;

    const previouslyFocused = document.activeElement as HTMLElement | null;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    closeButtonRef.current?.focus();

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose();
      }
    };

    window.addEventListener('keydown', onKeyDown);
    return () => {
      window.removeEventListener('keydown', onKeyDown);
      document.body.style.overflow = prevOverflow;
      previouslyFocused?.focus?.();
    };
  }, [activeCategoryId, onClose]);

  if (!activeCategoryId) return null;

  const activeCategory =
    MENU_CATEGORIES.find((cat) => cat.id === activeCategoryId) ?? MENU_CATEGORIES[0];
  const visibleDishes = filterDishesByDiet(activeCategory.dishes, dietFilter);

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-5 bg-black/82"
      role="presentation"
      onClick={(event) => {
        if (event.target === event.currentTarget) onClose();
      }}
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="menu-modal-title"
        className="relative flex max-h-[90vh] w-full max-w-[780px] flex-col overflow-hidden border border-[#c0b153]/35 bg-[#191815] shadow-2xl"
      >
        {/* Atmospheric Banner Header */}
        <div className="relative shrink-0 overflow-hidden border-b border-white/10 px-6 py-6 md:px-9 md:py-7">
          <div aria-hidden="true" className="absolute inset-0">
            <SafeImage
              src={activeCategory.image}
              alt=""
              className="h-full w-full object-cover object-right opacity-28 scale-110"
            />
            <div className="absolute inset-0 bg-gradient-to-r from-[#191815] via-[#191815]/92 to-[#191815]/68" />
          </div>

          <div className="relative z-10 flex items-start justify-between gap-4">
            <div>
              <div className="flex items-center gap-2.5 text-[12px] tracking-[0.08em] text-[#c0b153] tabular-nums">
                <span>Aangan Kitchen</span>
                <span aria-hidden="true" className="text-white/30">
                  ·
                </span>
                <span>{activeCategory.servingTime}</span>
              </div>
              <h3
                id="menu-modal-title"
                className="mt-1.5 font-serif text-[clamp(1.85rem,3.2vw,2.5rem)] leading-tight text-[#f5f4ef]"
              >
                {activeCategory.title} Menu
              </h3>
              <p className="mt-2 max-w-[46ch] text-[14px] leading-relaxed text-[#cac7bc]">
                {activeCategory.description}
              </p>
            </div>
            <button
              ref={closeButtonRef}
              type="button"
              onClick={onClose}
              aria-label="Close menu popup"
              className="inline-flex h-10 w-10 shrink-0 items-center justify-center border border-white/25 bg-[#161616]/70 text-[#f5f4ef] hover:border-[#c0b153] hover:text-[#c0b153] transition-colors cursor-pointer"
            >
              <X className="h-5 w-5" />
            </button>
          </div>
        </div>

        {/* Navigation Row: Category Tabs + Interactive Veg/Non-veg Filter */}
        <div className="shrink-0 flex flex-col gap-3 border-b border-white/10 bg-[#161616]/75 px-6 py-3 sm:flex-row sm:items-center sm:justify-between md:px-9">
          <div
            role="tablist"
            aria-label="Menu categories"
            className="flex items-center gap-6 overflow-x-auto"
          >
            {MENU_CATEGORIES.map((category) => {
              const selected = category.id === activeCategory.id;
              return (
                <button
                  key={category.id}
                  role="tab"
                  type="button"
                  aria-selected={selected}
                  onClick={() => onSelectCategory(category.id)}
                  className={`relative py-1.5 text-[15px] font-medium whitespace-nowrap shrink-0 transition-colors cursor-pointer border-b-2 ${
                    selected
                      ? 'text-[#c0b153] border-[#c0b153]'
                      : 'text-[#b8b5aa] border-transparent hover:text-[#f5f4ef]'
                  }`}
                >
                  {category.title}
                </button>
              );
            })}
          </div>

          {/* Dietary Filter Controls */}
          <div
            role="group"
            aria-label="Filter dishes by diet"
            className="flex items-center gap-1 self-start sm:self-auto border border-white/12 p-0.5 bg-[#1d1c18]"
          >
            {DIET_OPTIONS.map((option) => {
              const active = dietFilter === option.id;
              return (
                <button
                  key={option.id}
                  type="button"
                  aria-pressed={active}
                  onClick={() => setDietFilter(option.id)}
                  className={`px-3 py-1 text-xs font-medium whitespace-nowrap shrink-0 transition-colors cursor-pointer ${
                    active
                      ? 'bg-[#c0b153] text-[#161616]'
                      : 'text-[#c2bfb4] hover:text-[#f5f4ef]'
                  }`}
                >
                  {option.label}
                </button>
              );
            })}
          </div>
        </div>

        {/* Fine-Dining Legend Row */}
        <div className="shrink-0 flex flex-wrap items-center justify-between gap-3 border-b border-white/[0.06] bg-[#161616]/40 px-6 py-2.5 md:px-9 text-xs text-[#a9a69b]">
          <span className="tabular-nums">
            Showing {visibleDishes.length} of {activeCategory.dishes.length} sample dishes
            · taxes extra
          </span>
          <div className="flex items-center gap-4">
            <VegMark diet="veg" showLabel />
            <VegMark diet="non-veg" showLabel />
          </div>
        </div>

        {/* Scrollable Fine-Dining Dish List with Dotted Leaders */}
        <div className="flex-1 overflow-y-auto px-6 py-6 md:px-9 md:py-7">
          <ul className="space-y-6">
            {visibleDishes.map((dish) => (
              <li
                key={dish.id}
                className="border-b border-white/[0.07] pb-5 last:border-b-0 last:pb-1"
              >
                <div className="flex items-baseline gap-2.5">
                  <span className="translate-y-[1px]">
                    <VegMark diet={dish.diet} />
                  </span>
                  <h4 className="font-serif text-[19px] leading-snug text-[#f5f4ef]">
                    {dish.name}
                  </h4>
                  <span
                    aria-hidden="true"
                    className="flex-1 border-b border-dotted border-white/20 mb-1 min-w-[16px]"
                  />
                  <span className="shrink-0 font-sans text-[16px] font-semibold text-[#c0b153] tabular-nums">
                    {formatRupees(dish.price)}
                  </span>
                </div>
                <p className="mt-2 pl-6 text-[14px] leading-relaxed text-[#c2bfb4] max-w-[60ch]">
                  {dish.description}
                </p>
              </li>
            ))}
          </ul>
        </div>

        {/* Footer Action Bar */}
        <div className="shrink-0 flex items-center justify-between gap-4 border-t border-white/10 bg-[#161616] px-6 py-4 md:px-9">
          <p className="text-xs text-[#a6a398]">
            Demo menu · Allergen notes available on request
          </p>
          <a
            href="#reservation"
            onClick={onClose}
            className="btn-outline-editorial px-6 py-2 text-[14px] whitespace-nowrap shrink-0"
          >
            Book a Table
          </a>
        </div>
      </div>
    </div>
  );
}
