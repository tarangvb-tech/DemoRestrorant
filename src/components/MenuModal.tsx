import { useEffect, useRef } from 'react';
import { X } from 'lucide-react';
import { MENU_CATEGORIES, type MenuCategoryId } from '../data/aanganData';
import { formatRupees } from '../utils/restaurantLogic';
import { VegMark } from './VegMark';

interface MenuModalProps {
  activeCategoryId: MenuCategoryId | null;
  onSelectCategory: (categoryId: MenuCategoryId) => void;
  onClose: () => void;
}

export function MenuModal({
  activeCategoryId,
  onSelectCategory,
  onClose,
}: MenuModalProps) {
  const closeButtonRef = useRef<HTMLButtonElement>(null);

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

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 md:p-6 bg-black/80 backdrop-blur-sm"
      role="presentation"
      onClick={(event) => {
        if (event.target === event.currentTarget) onClose();
      }}
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="menu-modal-title"
        className="relative flex max-h-[88vh] w-full max-w-[740px] flex-col overflow-hidden border border-[#c0b153]/30 bg-[#1a1916] shadow-2xl"
      >
        {/* Modal Header */}
        <div className="flex items-start justify-between gap-4 border-b border-white/10 px-6 py-5 md:px-8 md:py-6">
          <div>
            <p className="text-[13px] text-[#c0b153] tabular-nums">
              {activeCategory.servingTime}
            </p>
            <h3
              id="menu-modal-title"
              className="mt-1 font-serif text-[clamp(1.65rem,3vw,2.25rem)] leading-tight text-[#f5f4ef]"
            >
              {activeCategory.title} Menu
            </h3>
          </div>
          <button
            ref={closeButtonRef}
            type="button"
            onClick={onClose}
            aria-label="Close menu popup"
            className="inline-flex h-10 w-10 shrink-0 items-center justify-center border border-white/25 text-[#f5f4ef] hover:border-[#c0b153] hover:text-[#c0b153] transition-colors cursor-pointer"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        {/* Category Switcher Tabs */}
        <div
          role="tablist"
          aria-label="Menu categories"
          className="flex items-center gap-6 border-b border-white/10 px-6 md:px-8 overflow-x-auto"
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
                className={`relative py-3.5 text-[15px] font-medium whitespace-nowrap shrink-0 transition-colors cursor-pointer ${
                  selected
                    ? 'text-[#c0b153]'
                    : 'text-[#b8b5aa] hover:text-[#f5f4ef]'
                }`}
              >
                {category.title}
                {selected && (
                  <span
                    aria-hidden="true"
                    className="absolute inset-x-0 bottom-0 h-[2px] bg-[#c0b153]"
                  />
                )}
              </button>
            );
          })}
        </div>

        {/* Legend Row */}
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-white/[0.06] bg-[#161616]/60 px-6 py-2.5 md:px-8 text-xs text-[#b8b5aa]">
          <span>Sample dishes &amp; pricing (taxes extra)</span>
          <div className="flex items-center gap-4">
            <VegMark diet="veg" showLabel />
            <VegMark diet="non-veg" showLabel />
          </div>
        </div>

        {/* Scrollable Dish List */}
        <div className="flex-1 overflow-y-auto px-6 py-5 md:px-8 md:py-6">
          <ul className="divide-y divide-white/10">
            {activeCategory.dishes.map((dish) => (
              <li key={dish.id} className="py-4 first:pt-1 last:pb-1">
                <div className="flex items-start justify-between gap-4">
                  <div className="min-w-0">
                    <div className="flex items-center gap-2.5">
                      <VegMark diet={dish.diet} />
                      <h4 className="font-serif text-[18px] leading-snug text-[#f5f4ef]">
                        {dish.name}
                      </h4>
                    </div>
                    <p className="mt-1.5 pl-6 text-[14px] leading-relaxed text-[#c2bfb4]">
                      {dish.description}
                    </p>
                  </div>
                  <span className="shrink-0 font-sans text-[16px] font-semibold text-[#c0b153] tabular-nums">
                    {formatRupees(dish.price)}
                  </span>
                </div>
              </li>
            ))}
          </ul>
        </div>

        {/* Footer Action */}
        <div className="flex items-center justify-between gap-4 border-t border-white/10 bg-[#161616] px-6 py-4 md:px-8">
          <p className="text-xs text-[#b8b5aa]">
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
