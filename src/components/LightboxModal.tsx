import { ChevronLeft, ChevronRight, X } from 'lucide-react';
import { useEffect } from 'react';
import { FOOD_GALLERY_ITEMS } from '../data/kitchenCatalogue';

export interface LightboxState {
  src: string;
  title: string;
  caption: string;
  galleryIndex?: number;
}

interface LightboxModalProps {
  active: LightboxState | null;
  onClose: () => void;
  onChange: (next: LightboxState) => void;
}

export function LightboxModal({ active, onClose, onChange }: LightboxModalProps) {
  useEffect(() => {
    if (!active) return;

    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose();
      } else if (
        e.key === 'ArrowRight' &&
        typeof active.galleryIndex === 'number'
      ) {
        const nextIdx = (active.galleryIndex + 1) % FOOD_GALLERY_ITEMS.length;
        const item = FOOD_GALLERY_ITEMS[nextIdx];
        onChange({
          src: item.image,
          title: item.title,
          caption: item.caption,
          galleryIndex: nextIdx,
        });
      } else if (
        e.key === 'ArrowLeft' &&
        typeof active.galleryIndex === 'number'
      ) {
        const prevIdx =
          (active.galleryIndex - 1 + FOOD_GALLERY_ITEMS.length) %
          FOOD_GALLERY_ITEMS.length;
        const item = FOOD_GALLERY_ITEMS[prevIdx];
        onChange({
          src: item.image,
          title: item.title,
          caption: item.caption,
          galleryIndex: prevIdx,
        });
      }
    };

    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [active, onClose, onChange]);

  if (!active) return null;

  const hasGalleryNav = typeof active.galleryIndex === 'number';

  const stepGallery = (dir: 1 | -1) => {
    if (typeof active.galleryIndex !== 'number') return;
    const idx =
      (active.galleryIndex + dir + FOOD_GALLERY_ITEMS.length) %
      FOOD_GALLERY_ITEMS.length;
    const item = FOOD_GALLERY_ITEMS[idx];
    onChange({
      src: item.image,
      title: item.title,
      caption: item.caption,
      galleryIndex: idx,
    });
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={active.title}
      className="fixed inset-0 z-50 bg-black/82 backdrop-blur-sm flex items-center justify-center p-4 sm:p-8"
      onClick={onClose}
    >
      <div
        className="relative max-w-5xl w-full bg-[#FAF6EF] border border-[#D8CEBF] overflow-hidden shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between px-5 py-4 bg-white border-b border-[#E5DDD0]">
          <div>
            <h3 className="font-display text-2xl font-bold text-[#161412]">
              {active.title}
            </h3>
            <p className="text-xs sm:text-sm text-[#5E564E]">{active.caption}</p>
          </div>
          <button
            type="button"
            aria-label="Close image lightbox"
            onClick={onClose}
            className="w-10 h-10 border border-[#D8CEBF] hover:border-[#C41E1E] flex items-center justify-center text-[#161412] transition-colors cursor-pointer shrink-0"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="relative bg-[#161412] flex items-center justify-center max-h-[75vh]">
          <img
            src={active.src}
            alt={active.title}
            referrerPolicy="no-referrer"
            className="max-h-[72vh] w-auto object-contain"
          />

          {hasGalleryNav && (
            <>
              <button
                type="button"
                aria-label="Previous gallery photograph"
                onClick={() => stepGallery(-1)}
                className="absolute left-3 top-1/2 -translate-y-1/2 w-10 h-10 bg-white/90 border border-[#D8CEBF] hover:border-[#C41E1E] text-[#161412] flex items-center justify-center cursor-pointer shadow-md"
              >
                <ChevronLeft className="w-5 h-5" />
              </button>
              <button
                type="button"
                aria-label="Next gallery photograph"
                onClick={() => stepGallery(1)}
                className="absolute right-3 top-1/2 -translate-y-1/2 w-10 h-10 bg-white/90 border border-[#D8CEBF] hover:border-[#C41E1E] text-[#161412] flex items-center justify-center cursor-pointer shadow-md"
              >
                <ChevronRight className="w-5 h-5" />
              </button>
            </>
          )}
        </div>
      </div>
    </div>
  );
}
