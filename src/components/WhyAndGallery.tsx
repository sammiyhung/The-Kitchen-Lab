import { Expand } from 'lucide-react';
import { useKitchen } from '../context/KitchenContext';
import { FOOD_GALLERY_ITEMS } from '../data/kitchenCatalogue';
import { ClipImageReveal, RevealBlock } from './MotionPrimitives';

interface WhyAndGalleryProps {
  onOpenLightbox: (src: string, title: string, caption: string, index?: number) => void;
}

const BRAND_VALUES = [
  {
    num: '01.',
    title: 'Authentic Nigerian Flavours',
    copy: 'Every soup, rice dish, and sauce respects traditional regional techniques—from fresh uziza and uda to slow-reduced palm-fruit broths.',
  },
  {
    num: '02.',
    title: 'Carefully Selected Ingredients',
    copy: 'Prepared with fresh leafy greens, wild-harvested spices, clean coastal seafood, and quality cuts chosen for depth of flavour.',
  },
  {
    num: '03.',
    title: 'Beautiful Food Presentation',
    copy: 'Thoughtful plating, sealed meal bowls, sculpted celebration cakes, and abundant sharing trays designed to arrive looking remarkable.',
  },
  {
    num: '04.',
    title: 'Attention to Preparation',
    copy: 'Unrushed simmering, crisp small-chops frying temperatures, tender open-flame grilling, and consistent portion balance.',
  },
  {
    num: '05.',
    title: 'Memorable Culinary Experiences',
    copy: 'Built to serve quiet weekday cravings, family weekend feasts, intimate celebrations, and large corporate gatherings with equal care.',
  },
];

export function WhyAndGallery({ onOpenLightbox }: WhyAndGalleryProps) {
  const { categories, menuItems } = useKitchen();
  const activeCategoryCount = categories.filter((c) => c.published).length;
  const activeDishCount = menuItems.filter((m) => m.published).length;

  return (
    <>
      {/* G. WHY THE KITCHEN LAB */}
      <section
        id="why"
        className="bg-white text-[#161412] py-12 sm:py-18 lg:py-28 border-b border-[#E5DDD0]"
      >
        <div className="max-w-[1440px] mx-auto px-4 sm:px-8 lg:px-12">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 sm:gap-12 lg:gap-16 items-start">
            <div className="lg:col-span-5 lg:sticky lg:top-24 space-y-5">
              <RevealBlock direction="left">
                <p className="text-[11px] sm:text-xs uppercase tracking-[0.22em] text-[#C41E1E] font-semibold">
                  Culinary Philosophy
                </p>
                <h2 className="mt-2 font-display text-[clamp(1.85rem,3.8vw,3.5rem)] font-bold leading-[1.06] text-[#161412]">
                  Why The Kitchen Lab
                </h2>
                <p className="mt-3 text-sm sm:text-base text-[#4E4740] leading-relaxed max-w-md">
                  Modern African hospitality begins in the kitchen—where tradition, craft, and visual
                  discipline come together on every plate.
                </p>
              </RevealBlock>

              <div className="pt-4 sm:pt-6 border-t border-[#E5DDD0] grid grid-cols-2 gap-6 max-w-sm">
                <div>
                  <p className="font-display text-3xl sm:text-4xl font-bold text-[#C41E1E] tabular-nums">
                    {activeCategoryCount}
                  </p>
                  <p className="text-[11px] sm:text-xs uppercase tracking-[0.14em] text-[#686058]">
                    Published Categories
                  </p>
                </div>
                <div>
                  <p className="font-display text-3xl sm:text-4xl font-bold text-[#161412] tabular-nums">
                    {activeDishCount}
                  </p>
                  <p className="text-[11px] sm:text-xs uppercase tracking-[0.14em] text-[#686058]">
                    Active Menu Offerings
                  </p>
                </div>
              </div>
            </div>

            {/* 2-Column Values Grid on Tablet / Compact List on Mobile & Desktop */}
            <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-1 gap-4 sm:gap-5 lg:gap-0 lg:divide-y lg:divide-[#E5DDD0] lg:border-t lg:border-b lg:border-[#E5DDD0]">
              {BRAND_VALUES.map((val, idx) => (
                <RevealBlock
                  key={val.num}
                  direction="right"
                  delay={idx * 0.04}
                  className="p-4 sm:p-5 lg:px-0 lg:py-7 bg-[#FAF6EF] lg:bg-transparent border border-[#E5DDD0] lg:border-0 grid grid-cols-1 lg:grid-cols-12 gap-2 lg:gap-6 items-baseline"
                >
                  <div className="lg:col-span-5 flex items-baseline gap-2.5">
                    <span className="text-xs font-bold tracking-widest text-[#C41E1E] tabular-nums">
                      {val.num}
                    </span>
                    <h3 className="font-display text-xl sm:text-2xl font-bold text-[#161412]">
                      {val.title}
                    </h3>
                  </div>
                  <p className="lg:col-span-7 text-xs sm:text-base text-[#4E4740] leading-relaxed">
                    {val.copy}
                  </p>
                </RevealBlock>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* H. FOOD GALLERY — 2-UP MASONRY EVEN ON MOBILE */}
      <section
        id="gallery"
        className="bg-[#FAF6EF] text-[#161412] py-12 sm:py-18 lg:py-28 border-b border-[#E5DDD0]"
      >
        <div className="max-w-[1440px] mx-auto px-4 sm:px-8 lg:px-12">
          <RevealBlock className="flex flex-col md:flex-row md:items-end justify-between gap-4 pb-6 sm:pb-12 border-b border-[#E5DDD0]">
            <div className="max-w-2xl space-y-2">
              <p className="text-[11px] sm:text-xs uppercase tracking-[0.22em] text-[#C41E1E] font-semibold">
                Editorial Portfolio
              </p>
              <h2 className="font-display text-[clamp(1.85rem,3.8vw,3.5rem)] font-bold leading-tight text-[#161412]">
                The Culinary Gallery
              </h2>
            </div>
            <p className="text-xs sm:text-sm text-[#5E564E] max-w-md">
              Select any photograph to inspect textures, garnishes, and plating in full-screen
              lightbox view.
            </p>
          </RevealBlock>

          {/* 2-Column Mobile Masonry Mosaic / 12-Column Tablet & Desktop */}
          <div className="mt-6 sm:mt-12 grid grid-cols-2 md:grid-cols-12 gap-3 sm:gap-5 lg:gap-6">
            {FOOD_GALLERY_ITEMS.map((item, idx) => {
              const spanClass =
                item.aspect === 'wide'
                  ? 'col-span-2 md:col-span-7 aspect-[16/10]'
                  : item.aspect === 'tall'
                    ? 'col-span-1 md:col-span-5 aspect-square md:aspect-[4/4]'
                    : 'col-span-1 md:col-span-4 aspect-[4/3]';

              return (
                <ClipImageReveal key={item.id} delay={idx * 0.04} className={spanClass}>
                  <button
                    type="button"
                    onClick={() => onOpenLightbox(item.image, item.title, item.caption, idx)}
                    className="group relative w-full h-full overflow-hidden bg-white p-1.5 sm:p-2 border border-[#E5DDD0] shadow-sm hover:shadow-xl hover:shadow-black/10 text-left cursor-zoom-in transition-shadow focus-visible:outline-2 focus-visible:outline-[#C41E1E]"
                  >
                    <div className="relative w-full h-full overflow-hidden">
                      <img
                        src={item.image}
                        alt={`${item.title} — ${item.caption}`}
                        loading="lazy"
                        referrerPolicy="no-referrer"
                        className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                      />
                      <div
                        aria-hidden="true"
                        className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent opacity-80 group-hover:opacity-90 transition-opacity"
                      />

                      <div className="hidden sm:flex absolute top-3.5 right-3.5 w-9 h-9 bg-white/90 text-[#161412] items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity shadow-sm">
                        <Expand className="w-4 h-4" aria-hidden="true" />
                      </div>

                      <div className="absolute inset-x-0 bottom-0 p-3 sm:p-5">
                        <p className="text-[9px] sm:text-[11px] uppercase tracking-[0.14em] text-[#FAF6EF]/85 font-semibold">
                          {item.category}
                        </p>
                        <h3 className="mt-0.5 font-display text-sm sm:text-xl lg:text-2xl font-bold text-white leading-tight">
                          {item.title}
                        </h3>
                        <p className="hidden sm:block mt-1 text-xs sm:text-sm text-zinc-200 line-clamp-2">
                          {item.caption}
                        </p>
                      </div>
                    </div>
                  </button>
                </ClipImageReveal>
              );
            })}
          </div>
        </div>
      </section>
    </>
  );
}
