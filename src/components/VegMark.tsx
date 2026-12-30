import type { DietType } from '../data/aanganData';

interface VegMarkProps {
  diet: DietType;
  showLabel?: boolean;
}

/**
 * Authentic Indian veg/non-veg dietary mark:
 * green square + green dot for vegetarian, maroon square + maroon triangle for non-vegetarian.
 */
export function VegMark({ diet, showLabel = false }: VegMarkProps) {
  const isVeg = diet === 'veg';
  const label = isVeg ? 'Vegetarian' : 'Non-vegetarian';

  return (
    <span
      className="inline-flex items-center gap-1.5 shrink-0"
      aria-label={label}
      title={label}
    >
      <span
        className={`inline-flex h-3.5 w-3.5 items-center justify-center rounded-[2px] border ${
          isVeg ? 'border-[#5CA66B]' : 'border-[#C65C4E]'
        }`}
        aria-hidden="true"
      >
        {isVeg ? (
          <span className="h-1.5 w-1.5 rounded-full bg-[#5CA66B]" />
        ) : (
          <svg
            viewBox="0 0 10 10"
            className="h-2 w-2 fill-[#C65C4E]"
            aria-hidden="true"
          >
            <polygon points="5,1.5 9,8.5 1,8.5" />
          </svg>
        )}
      </span>
      {showLabel && (
        <span className="text-xs text-[#b8b5aa] whitespace-nowrap">
          {isVeg ? 'Veg' : 'Non-veg'}
        </span>
      )}
    </span>
  );
}
