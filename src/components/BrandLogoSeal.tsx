import { BRAND_LOGO_URL } from '../data/kitchenCatalogue';

interface BrandLogoSealProps {
  size?: 'sm' | 'md' | 'lg' | 'xl';
  className?: string;
}

export function BrandLogoSeal({ size = 'md', className = '' }: BrandLogoSealProps) {
  const dimensions =
    size === 'sm'
      ? 'h-11 w-auto'
      : size === 'lg'
        ? 'h-24 sm:h-28 w-auto'
        : size === 'xl'
          ? 'h-32 sm:h-36 w-auto'
          : 'h-14 w-auto';

  return (
    <img
      src={BRAND_LOGO_URL}
      alt="The Kitchen Lab — taste. savour. smile."
      referrerPolicy="no-referrer"
      className={`shrink-0 object-contain select-none ${dimensions} ${className}`}
    />
  );
}
