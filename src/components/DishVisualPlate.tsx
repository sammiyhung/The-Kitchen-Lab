import { useState } from 'react';
import { MenuItem } from '../types/kitchen';

interface DishVisualPlateProps {
  item: MenuItem;
  aspectClass?: string;
  compact?: boolean;
  onClickImage?: (src: string, title: string, caption: string) => void;
}

function SpecimenIcon({
  type,
  compact,
}: {
  type: MenuItem['specimenType'];
  compact?: boolean;
}) {
  const sizeClass = compact ? 'w-7 h-7 sm:w-10 sm:h-10' : 'w-10 h-10 sm:w-11 sm:h-11';
  switch (type) {
    case 'soup':
    case 'swallow':
      return (
        <svg viewBox="0 0 64 64" className={`${sizeClass} text-[#C41E1E]`} fill="none" stroke="currentColor" strokeWidth="1.5">
          <path d="M12 28h40c0 12.15-8.95 22-20 22s-20-9.85-20-22Z" />
          <path d="M20 50h24" strokeLinecap="round" />
          <path d="M24 18c0-3 2-4 2-7M32 16c0-3 2-4 2-7M40 18c0-3 2-4 2-7" strokeLinecap="round" opacity="0.7" />
        </svg>
      );
    case 'cake':
    case 'parfait':
    case 'pastry':
      return (
        <svg viewBox="0 0 64 64" className={`${sizeClass} text-[#C41E1E]`} fill="none" stroke="currentColor" strokeWidth="1.5">
          <rect x="14" y="34" width="36" height="16" rx="2" />
          <rect x="20" y="22" width="24" height="12" rx="1.5" />
          <path d="M32 12v10M28 15c1.5-2 6.5-2 8 0" strokeLinecap="round" />
          <path d="M14 40c4 3 8 3 12 0s8-3 12 0 8 3 12 0" opacity="0.7" />
        </svg>
      );
    case 'grill':
    case 'shawarma':
    case 'chops':
    case 'protein':
      return (
        <svg viewBox="0 0 64 64" className={`${sizeClass} text-[#C41E1E]`} fill="none" stroke="currentColor" strokeWidth="1.5">
          <path d="M14 48 50 12" strokeLinecap="round" />
          <circle cx="25" cy="37" r="5" />
          <circle cx="34" cy="28" r="5" />
          <circle cx="43" cy="19" r="4" />
          <path d="M18 52h28" strokeLinecap="round" opacity="0.6" />
        </svg>
      );
    case 'yoghurt':
      return (
        <svg viewBox="0 0 64 64" className={`${sizeClass} text-[#C41E1E]`} fill="none" stroke="currentColor" strokeWidth="1.5">
          <path d="M24 14h16l2 8v28a2 2 0 0 1-2 2H24a2 2 0 0 1-2-2V22l2-8Z" />
          <path d="M22 28h20" opacity="0.65" />
          <path d="M26 10h12v4H26z" />
        </svg>
      );
    default:
      return (
        <svg viewBox="0 0 64 64" className={`${sizeClass} text-[#C41E1E]`} fill="none" stroke="currentColor" strokeWidth="1.5">
          <rect x="10" y="20" width="44" height="28" rx="2" />
          <path d="M10 30h44M32 20v28" opacity="0.6" />
          <circle cx="21" cy="25" r="2" />
          <circle cx="43" cy="39" r="2" />
        </svg>
      );
  }
}

export function DishVisualPlate({
  item,
  aspectClass = 'aspect-[4/3]',
  compact = false,
  onClickImage,
}: DishVisualPlateProps) {
  const [imgError, setImgError] = useState(false);

  if (item.image && !imgError) {
    return (
      <div className={`relative w-full overflow-hidden bg-[#EFE6D8] ${aspectClass} group`}>
        <img
          src={item.image}
          alt={`${item.name} — ${item.subcategory} at The Kitchen Lab`}
          loading="lazy"
          referrerPolicy="no-referrer"
          onError={() => setImgError(true)}
          onClick={() => onClickImage?.(item.image!, item.name, item.description)}
          className={`w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-105 ${
            onClickImage ? 'cursor-zoom-in' : ''
          }`}
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/25 via-transparent to-transparent opacity-60 group-hover:opacity-20 transition-opacity duration-500"
        />
      </div>
    );
  }

  return (
    <div
      className={`relative w-full overflow-hidden bg-gradient-to-br from-[#FBF8F3] via-[#F4ECE0] to-[#EDE2D1] border-b border-[#E5DDD0] flex flex-col justify-between ${
        compact ? 'p-3 sm:p-5' : 'p-4 sm:p-6'
      } ${aspectClass}`}
    >
      <div className="flex items-center justify-between gap-2 text-[10px] sm:text-[11px] tracking-[0.14em] uppercase text-[#686058]">
        <span className="truncate">{item.subcategory}</span>
        <span className="hidden sm:inline text-[#C41E1E] font-semibold shrink-0">
          Culinary Plate
        </span>
      </div>
      <div className="my-auto flex flex-col items-center text-center gap-1.5 sm:gap-3 py-1">
        <SpecimenIcon type={item.specimenType} compact={compact} />
        <p
          className={`font-display font-semibold text-[#161412] leading-tight line-clamp-2 ${
            compact ? 'text-base sm:text-2xl' : 'text-lg sm:text-2xl'
          }`}
        >
          {item.name}
        </p>
      </div>
      <div className="flex items-center justify-between gap-2 text-[10px] sm:text-xs text-[#686058] border-t border-[#E0D6C6] pt-2 sm:pt-3">
        <span className="truncate">{item.portionSize}</span>
        <span className="shrink-0 font-medium text-[#161412] hidden sm:inline">
          {item.availability}
        </span>
      </div>
    </div>
  );
}
