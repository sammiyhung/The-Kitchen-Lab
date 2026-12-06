import { Plus } from 'lucide-react';
import { useKitchen } from '../context/KitchenContext';
import { STUDIO_IMAGES } from '../data/kitchenCatalogue';
import { MenuItem } from '../types/kitchen';
import { BrandLogoSeal } from './BrandLogoSeal';
import { DishVisualPlate } from './DishVisualPlate';
import { ClipImageReveal, RevealBlock, TiltCard3D } from './MotionPrimitives';

interface BrandAndSignaturesProps {
  onOpenLightbox: (src: string, title: string, caption: string) => void;
}

const SIGNATURE_PRIORITY_IDS = [
  'oha-soup',
  'ofe-nsala',
  'edikang-ikong',
  'afang-soup',
  'banga-soup',
  'fisherman-soup',
  'egusi-soup',
  'native-palm-rice',
];

const STORY_CHAPTERS = [
  {
    index: '01',
    title: 'South-South & South-East Soul',
    body: 'Rooted in Nigeria’s richest soup and rice traditions—fresh uziza, tender shredded oha leaves, velvety banga extract, coastal shellfish, and smoky firewood-style jollof.',
  },
  {
    index: '02',
    title: 'Precision Meets Warm Hospitality',
    body: 'Every dish is prepared with disciplined technique and clean contemporary plating, giving heritage Nigerian cooking the presence of an international culinary house.',
  },
  {
    index: '03',
    title: 'Everyday Bowls to Grand Gatherings',
    body: 'Beyond soups and swallows, our studio crafts celebration cakes, flaky pastries, small chops, shawarma, open-flame barbecue, chilled yoghurt, layered parfaits, and event trays.',
  },
];

export function BrandAndSignatures({ onOpenLightbox }: BrandAndSignaturesProps) {
  const { menuItems, categories, addToBag, formatPriceDisplay } = useKitchen();

  const signatureDishes: MenuItem[] = SIGNATURE_PRIORITY_IDS.map((id) =>
    menuItems.find((item) => item.id === id && item.published)
  ).filter((item): item is MenuItem => Boolean(item));

  const leadDishes = signatureDishes.slice(0, 2);
  const tiltDishes = signatureDishes.slice(2);

  const getCategoryName = (catId: string) =>
    categories.find((c) => c.id === catId)?.name || 'Signature Dish';

  const handleQuickAdd = (dish: MenuItem) => {
    addToBag({
      itemId: dish.id,
      name: dish.name,
      categoryName: getCategoryName(dish.categoryId),
      quantity: 1,
      selectedVariation: dish.variations[0],
      selectedAddOns: [],
      unitPriceNaira: dish.samplePriceNaira,
      priceMode: dish.priceMode,
      portionSize: dish.portionSize,
    });
  };

  return (
    <>
      {/* B. BRAND INTRODUCTION */}
      <section
        id="brand-story"
        className="bg-white text-[#161412] py-12 sm:py-16 lg:py-28 border-b border-[#E5DDD0]"
      >
        <div className="max-w-[1440px] mx-auto px-4 sm:px-8 lg:px-12">
          {/* Mobile & Tablet Unique Compact Storytelling Layout */}
          <div className="lg:hidden space-y-6">
            <div className="grid grid-cols-12 gap-4 items-center">
              <div className="col-span-4">
                <div className="aspect-[4/5] overflow-hidden bg-[#F3ECE0] border border-[#E5DDD0] shadow-sm">
                  <img
                    src={STUDIO_IMAGES.bangaPouring}
                    alt="Chef ladling velvety Nigerian Banga soup at The Kitchen Lab"
                    loading="lazy"
                    referrerPolicy="no-referrer"
                    onClick={() =>
                      onOpenLightbox(
                        STUDIO_IMAGES.bangaPouring,
                        'The Banga Pour',
                        'Slow-simmered palm-fruit broth poured fresh over Niger Delta catfish, periwinkle, and starch.'
                      )
                    }
                    className="w-full h-full object-cover cursor-zoom-in"
                  />
                </div>
              </div>
              <div className="col-span-8 space-y-2">
                <div className="flex items-center gap-2.5">
                  <BrandLogoSeal size="sm" />
                  <p className="text-[11px] uppercase tracking-[0.18em] text-[#C41E1E] font-semibold">
                    Brand Story
                  </p>
                </div>
                <h2 className="font-display text-2xl sm:text-4xl font-bold leading-[1.06] text-[#161412]">
                  MORE THAN FOOD. IT&apos;S A CULINARY EXPERIENCE.
                </h2>
              </div>
            </div>

            <p className="text-sm sm:text-base text-[#4E4740] leading-relaxed">
              The Kitchen Lab brings Nigerian culinary artistry into bright, modern focus—where
              every soup pot, rice bowl, pastry box, and celebration platter honours genuine flavours
              without compromise.
            </p>

            {/* Horizontal Swipe on Phone / 3-Column Grid on Tablet */}
            <div className="flex sm:grid sm:grid-cols-3 gap-3 overflow-x-auto snap-x snap-mandatory pb-2 -mx-4 px-4 sm:mx-0 sm:px-0">
              {STORY_CHAPTERS.map((ch) => (
                <div
                  key={ch.index}
                  className="snap-start shrink-0 w-[76vw] sm:w-auto bg-[#FAF6EF] border border-[#E5DDD0] p-4 space-y-2"
                >
                  <p className="text-[11px] font-bold uppercase tracking-[0.18em] text-[#C41E1E] tabular-nums">
                    {ch.index}
                  </p>
                  <h3 className="font-display text-lg sm:text-xl font-bold text-[#161412]">
                    {ch.title}
                  </h3>
                  <p className="text-xs sm:text-sm text-[#4E4740] leading-relaxed">{ch.body}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Desktop Pinned Editorial Layout */}
          <div className="hidden lg:grid grid-cols-12 gap-16 items-start">
            <div className="col-span-5 sticky top-24 space-y-6">
              <BrandLogoSeal size="lg" />

              <ClipImageReveal>
                <div className="relative overflow-hidden bg-[#F3ECE0] border border-[#E5DDD0] shadow-xl shadow-black/5">
                  <img
                    src={STUDIO_IMAGES.bangaPouring}
                    alt="Chef ladling velvety Nigerian Banga soup over fresh catfish and starch at The Kitchen Lab"
                    loading="lazy"
                    referrerPolicy="no-referrer"
                    onClick={() =>
                      onOpenLightbox(
                        STUDIO_IMAGES.bangaPouring,
                        'The Banga Pour',
                        'Slow-simmered palm-fruit broth poured fresh over Niger Delta catfish, periwinkle, and starch.'
                      )
                    }
                    className="w-full aspect-[4/5] object-cover cursor-zoom-in transition-transform duration-700 hover:scale-[1.03]"
                  />
                </div>
              </ClipImageReveal>
            </div>

            <div className="col-span-7 space-y-12 pt-4">
              <RevealBlock direction="right">
                <p className="text-xs uppercase tracking-[0.22em] text-[#C41E1E] font-semibold">
                  Brand Story
                </p>
                <h2 className="mt-3 font-display text-[clamp(2.6rem,4.4vw,3.9rem)] font-bold leading-[1.04] tracking-tight text-[#161412]">
                  MORE THAN FOOD. IT&apos;S A CULINARY EXPERIENCE.
                </h2>
                <p className="mt-5 text-lg text-[#4E4740] leading-relaxed max-w-2xl">
                  The Kitchen Lab brings Nigerian culinary artistry into bright, modern focus—where
                  every soup pot, rice bowl, pastry box, and celebration platter honours genuine
                  flavours without compromise.
                </p>
              </RevealBlock>

              <div className="relative pl-8 border-l border-[#E5DDD0] space-y-10">
                {STORY_CHAPTERS.map((ch, idx) => (
                  <RevealBlock
                    key={ch.index}
                    direction={idx % 2 === 0 ? 'right' : 'left'}
                    delay={0.05}
                    className="relative bg-[#FAF6EF] border border-[#E5DDD0] p-8"
                  >
                    <span
                      aria-hidden="true"
                      className="absolute -left-[39px] top-8 w-3 h-3 bg-[#C41E1E] border-2 border-white"
                    />
                    <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#C41E1E] tabular-nums">
                      {ch.index}
                    </p>
                    <h3 className="mt-2 font-display text-3xl font-bold text-[#161412]">
                      {ch.title}
                    </h3>
                    <p className="mt-2.5 text-base text-[#4E4740] leading-relaxed">{ch.body}</p>
                  </RevealBlock>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* C. SIGNATURE NIGERIAN DISHES */}
      <section
        id="signatures"
        className="bg-[#F3ECE0] text-[#161412] py-12 sm:py-18 lg:py-28 border-b border-[#E2D8C8]"
      >
        <div className="max-w-[1440px] mx-auto px-4 sm:px-8 lg:px-12">
          <RevealBlock className="flex flex-col md:flex-row md:items-end justify-between gap-4 pb-8 sm:pb-12 border-b border-[#DDD2C2]">
            <div className="max-w-2xl space-y-2">
              <p className="text-[11px] sm:text-xs uppercase tracking-[0.22em] text-[#C41E1E] font-semibold">
                Curated Heritage Plates
              </p>
              <h2 className="font-display text-[clamp(1.9rem,4vw,3.6rem)] font-bold leading-tight text-[#161412]">
                Signature Nigerian Dishes
              </h2>
            </div>
            <p className="text-xs sm:text-base text-[#5E564E] max-w-md">
              Rich South-South and South-East classics simmered with fresh seafood, indigenous
              leaves, and unhurried culinary precision.
            </p>
          </RevealBlock>

          {/* Mobile & Tablet Compact 2-Column Lead Pair (No Tall Vertical Stack) */}
          <div className="mt-6 grid grid-cols-2 gap-3 sm:gap-5 lg:hidden">
            {leadDishes.map((dish, idx) => (
              <div
                key={dish.id}
                className="bg-white border border-[#E5DDD0] flex flex-col justify-between shadow-xs"
              >
                <div className="p-1.5 sm:p-2">
                  <DishVisualPlate
                    item={dish}
                    compact
                    aspectClass="aspect-[4/3]"
                    onClickImage={onOpenLightbox}
                  />
                </div>
                <div className="p-3 sm:p-5 flex-1 flex flex-col justify-between gap-3">
                  <div className="space-y-1">
                    <p className="text-[10px] sm:text-xs font-bold text-[#C41E1E] uppercase tracking-wider tabular-nums">
                      0{idx + 1} · Signature
                    </p>
                    <h3 className="font-display text-lg sm:text-2xl font-bold text-[#161412] leading-tight">
                      {dish.name}
                    </h3>
                    <p className="hidden sm:block text-xs text-[#4E4740] line-clamp-2">
                      {dish.description}
                    </p>
                  </div>

                  <div className="pt-2 border-t border-[#EAE2D6] flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                    <span className="text-xs sm:text-sm font-bold tabular-nums text-[#161412]">
                      {formatPriceDisplay(dish)}
                    </span>
                    <button
                      type="button"
                      onClick={() => handleQuickAdd(dish)}
                      className="inline-flex items-center justify-center gap-1 px-2.5 py-1.5 bg-[#161412] hover:bg-[#C41E1E] text-white text-[11px] font-semibold uppercase tracking-wider transition-colors cursor-pointer"
                    >
                      <Plus className="w-3 h-3" aria-hidden="true" />
                      <span>Add</span>
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Desktop Magazine Editorial Lead Spreads (01 & 02) */}
          <div className="hidden lg:block mt-14 space-y-16">
            {leadDishes.map((dish, idx) => {
              const reversed = idx === 1;
              return (
                <div
                  key={dish.id}
                  className="grid grid-cols-12 gap-8 items-center"
                >
                  <div className={`col-span-7 ${reversed ? 'order-2' : 'order-1'}`}>
                    <ClipImageReveal>
                      <div className="relative bg-white p-3 shadow-lg shadow-black/5 border border-[#E5DDD0]">
                        <DishVisualPlate
                          item={dish}
                          aspectClass="aspect-[16/10]"
                          onClickImage={onOpenLightbox}
                        />
                      </div>
                    </ClipImageReveal>
                  </div>

                  <RevealBlock
                    direction={reversed ? 'left' : 'right'}
                    className={`col-span-5 ${
                      reversed ? 'order-1 pr-6' : 'order-2 pl-6'
                    } space-y-4`}
                  >
                    <div className="flex items-baseline gap-3">
                      <span className="font-display text-6xl font-bold text-[#C41E1E] tabular-nums leading-none">
                        0{idx + 1}
                      </span>
                      <span className="text-xs uppercase tracking-[0.18em] text-[#686058] font-semibold">
                        {dish.subcategory}
                      </span>
                    </div>

                    <h3 className="font-display text-4xl font-bold text-[#161412]">
                      {dish.name}
                    </h3>

                    <p className="text-base text-[#4E4740] leading-relaxed">
                      {dish.description}
                    </p>

                    <div className="pt-3 border-t border-[#DDD2C2] flex items-center justify-between gap-4">
                      <div>
                        <p className="text-sm font-bold tabular-nums text-[#161412]">
                          {formatPriceDisplay(dish)}
                        </p>
                        <p className="text-xs text-[#686058]">{dish.portionSize}</p>
                      </div>
                      <button
                        type="button"
                        onClick={() => handleQuickAdd(dish)}
                        className="inline-flex items-center gap-2 px-5 py-2.5 bg-[#161412] hover:bg-[#C41E1E] text-white text-xs font-semibold uppercase tracking-[0.12em] transition-colors cursor-pointer"
                      >
                        <Plus className="w-3.5 h-3.5" aria-hidden="true" />
                        <span>Add to Order Tray</span>
                      </button>
                    </div>
                  </RevealBlock>
                </div>
              );
            })}
          </div>

          {/* 2-Column Mobile / 3-Column Tablet & Desktop 3D Perspective Plates */}
          <div className="mt-4 sm:mt-8 lg:mt-16 grid grid-cols-2 md:grid-cols-3 gap-3 sm:gap-6 lg:gap-8">
            {tiltDishes.map((dish, idx) => (
              <RevealBlock key={dish.id} delay={idx * 0.04}>
                <TiltCard3D className="bg-white border border-[#E5DDD0] shadow-xs hover:shadow-xl hover:shadow-black/10 flex flex-col">
                  <DishVisualPlate
                    item={dish}
                    compact
                    aspectClass="aspect-[4/3]"
                    onClickImage={onOpenLightbox}
                  />

                  <div className="p-3 sm:p-5 lg:p-6 flex-1 flex flex-col justify-between gap-3 sm:gap-5">
                    <div className="space-y-1 sm:space-y-2">
                      <div className="flex items-center justify-between gap-1 text-[10px] sm:text-xs text-[#686058]">
                        <span className="font-semibold text-[#C41E1E] tabular-nums truncate">
                          0{idx + 3}. {dish.subcategory}
                        </span>
                      </div>

                      <h3 className="font-display text-lg sm:text-2xl font-bold text-[#161412] leading-tight">
                        {dish.name}
                      </h3>

                      <p className="hidden sm:block text-sm text-[#4E4740] leading-relaxed line-clamp-3">
                        {dish.description}
                      </p>
                    </div>

                    <div className="pt-2.5 sm:pt-4 border-t border-[#EAE2D6] flex flex-col sm:flex-row sm:items-center justify-between gap-2 sm:gap-3">
                      <span className="text-xs sm:text-sm font-bold tabular-nums text-[#161412]">
                        {formatPriceDisplay(dish)}
                      </span>
                      <button
                        type="button"
                        onClick={() => handleQuickAdd(dish)}
                        className="inline-flex items-center justify-center gap-1 px-2.5 sm:px-3.5 py-1.5 sm:py-2 text-[11px] sm:text-xs font-semibold uppercase tracking-wider bg-[#FAF6EF] hover:bg-[#C41E1E] text-[#161412] hover:text-white border border-[#D8CEBF] hover:border-[#C41E1E] transition-colors cursor-pointer"
                      >
                        <Plus className="w-3 h-3 sm:w-3.5 sm:h-3.5" aria-hidden="true" />
                        <span>Add</span>
                      </button>
                    </div>
                  </div>
                </TiltCard3D>
              </RevealBlock>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
