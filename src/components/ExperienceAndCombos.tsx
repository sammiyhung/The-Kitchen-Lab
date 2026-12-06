import { ArrowUpRight } from 'lucide-react';
import { motion, useReducedMotion, useScroll, useTransform } from 'motion/react';
import { useRef } from 'react';
import { useKitchen } from '../context/KitchenContext';
import { SIGNATURE_COMBINATIONS, STUDIO_IMAGES } from '../data/kitchenCatalogue';
import { ClipImageReveal, RevealBlock, TiltCard3D } from './MotionPrimitives';

interface ExperienceAndCombosProps {
  onOpenLightbox: (src: string, title: string, caption: string) => void;
  onSelectComboEnquiry: (comboTitle: string) => void;
}

const EXPERIENCE_CHAPTERS = [
  {
    index: '01.',
    title: 'Soup Pouring & Extraction',
    detail:
      'Palm fruit slowly reduced, aromatic spices toasted fresh, and thick coastal broths ladled hot over tender fish and meats.',
    image: STUDIO_IMAGES.bangaPouring,
  },
  {
    index: '02.',
    title: 'Leafy Heritage & Seafood Prep',
    detail:
      'Hand-shredded oha leaves, crisp afang and waterleaf, cleaned periwinkles, jumbo prawns, and whole river catfish.',
    image: STUDIO_IMAGES.ohaAfang,
  },
  {
    index: '03.',
    title: 'Fire, Grill & Party Craft',
    detail:
      'Smoky party rice, open-flame barbecue fish and skewers, golden small chops, and toasted gourmet shawarma wraps.',
    image: STUDIO_IMAGES.smallChopsGrill,
  },
  {
    index: '04.',
    title: 'Patisserie & Layered Desserts',
    detail:
      'Sculpted celebration cakes alongside crystal dessert parfaits layered with yoghurt cream, sponge crumb, and fresh fruit.',
    image: STUDIO_IMAGES.cakeParfait,
  },
];

export function ExperienceAndCombos({
  onOpenLightbox,
  onSelectComboEnquiry,
}: ExperienceAndCombosProps) {
  const { addToBag } = useKitchen();
  const prefersReduced = useReducedMotion();
  const expRef = useRef<HTMLElement>(null);

  const { scrollYProgress } = useScroll({
    target: expRef,
    offset: ['start end', 'end start'],
  });

  const stripX = useTransform(scrollYProgress, [0, 1], prefersReduced ? [0, 0] : [24, -24]);

  const handleAddComboToTray = (combo: (typeof SIGNATURE_COMBINATIONS)[number]) => {
    addToBag({
      itemId: combo.id,
      name: combo.title,
      categoryName: 'Signature Combination',
      quantity: 1,
      selectedVariation: combo.servingNote,
      selectedAddOns: [],
      priceMode: 'quote',
      portionSize: 'Custom Pairing',
    });
  };

  return (
    <>
      {/* E. THE KITCHEN LAB EXPERIENCE */}
      <section
        id="experience"
        ref={expRef}
        className="bg-[#FAF6EF] text-[#161412] py-12 sm:py-18 lg:py-28 border-b border-[#E5DDD0] overflow-hidden"
      >
        <div className="max-w-[1440px] mx-auto px-4 sm:px-8 lg:px-12">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 sm:gap-8 items-end mb-6 sm:mb-12">
            <RevealBlock direction="left" className="lg:col-span-7 space-y-2">
              <p className="text-[11px] sm:text-xs uppercase tracking-[0.22em] text-[#C41E1E] font-semibold">
                Inside The Kitchen Lab
              </p>
              <h2 className="font-display text-[clamp(1.85rem,3.8vw,3.5rem)] font-bold leading-tight text-[#161412]">
                Prepared With Intention, Served With Presence
              </h2>
            </RevealBlock>
            <RevealBlock direction="right" className="lg:col-span-5">
              <p className="text-xs sm:text-base text-[#4E4740] leading-relaxed">
                Every detail—from how fresh vegetables are shredded to how steaming soup meets
                smooth pounded yam—shapes the experience at the table.
              </p>
            </RevealBlock>
          </div>

          {/* Horizontal Swipe Track on Mobile & Tablet / 4-Col Staggered Grid on Desktop */}
          <motion.div
            style={{ x: stripX }}
            className="flex lg:grid lg:grid-cols-4 gap-4 lg:gap-7 overflow-x-auto lg:overflow-visible snap-x snap-mandatory pb-3 lg:pb-0 -mx-4 px-4 lg:mx-0 lg:px-0"
          >
            {EXPERIENCE_CHAPTERS.map((chapter, idx) => (
              <div
                key={chapter.index}
                className={`snap-start shrink-0 w-[72vw] sm:w-[44vw] lg:w-auto group flex flex-col bg-white border border-[#E5DDD0] shadow-xs ${
                  idx % 2 === 1 ? 'lg:translate-y-6' : ''
                }`}
              >
                <ClipImageReveal delay={idx * 0.05}>
                  <div className="aspect-[16/11] sm:aspect-[4/3] overflow-hidden bg-[#EFE6D8]">
                    <img
                      src={chapter.image}
                      alt={chapter.title}
                      loading="lazy"
                      referrerPolicy="no-referrer"
                      onClick={() => onOpenLightbox(chapter.image, chapter.title, chapter.detail)}
                      className="w-full h-full object-cover cursor-zoom-in transition-transform duration-700 group-hover:scale-105"
                    />
                  </div>
                </ClipImageReveal>
                <div className="p-4 sm:p-6 space-y-1.5 sm:space-y-2.5">
                  <p className="text-[11px] sm:text-xs font-bold tracking-[0.16em] text-[#C41E1E] tabular-nums">
                    {chapter.index}
                  </p>
                  <h3 className="font-display text-xl sm:text-2xl font-bold text-[#161412]">
                    {chapter.title}
                  </h3>
                  <p className="text-xs sm:text-sm text-[#4E4740] leading-relaxed line-clamp-3 sm:line-clamp-none">
                    {chapter.detail}
                  </p>
                </div>
              </div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* F. SIGNATURE FOOD COMBINATIONS */}
      <section
        id="combinations"
        className="bg-[#F3ECE0] text-[#161412] py-12 sm:py-18 lg:py-28 border-b border-[#E2D8C8]"
      >
        <div className="max-w-[1440px] mx-auto px-4 sm:px-8 lg:px-12">
          <RevealBlock className="flex flex-col md:flex-row md:items-end justify-between gap-4 pb-6 sm:pb-12 border-b border-[#DDD2C2]">
            <div className="max-w-2xl space-y-2">
              <p className="text-[11px] sm:text-xs uppercase tracking-[0.22em] text-[#C41E1E] font-semibold">
                Curated Pairings
              </p>
              <h2 className="font-display text-[clamp(1.85rem,3.8vw,3.5rem)] font-bold leading-tight text-[#161412]">
                Signature Food Combinations
              </h2>
            </div>
            <p className="text-xs sm:text-sm text-[#5E564E] max-w-md">
              Timeless Nigerian soup-and-swallow harmonies prepared fresh to order. Pricing is
              confirmed per portion size on enquiry.
            </p>
          </RevealBlock>

          {/* 2-Column Mobile & Tablet / 3-Column Desktop Grid */}
          <div className="mt-6 sm:mt-12 grid grid-cols-2 lg:grid-cols-3 gap-3 sm:gap-6 lg:gap-8">
            {SIGNATURE_COMBINATIONS.map((combo, idx) => (
              <RevealBlock key={combo.id} delay={idx * 0.04}>
                <TiltCard3D className="flex flex-col bg-white border border-[#E5DDD0] shadow-xs hover:shadow-xl hover:shadow-black/8">
                  {combo.image && (
                    <div className="aspect-[4/3] sm:aspect-[16/10] overflow-hidden bg-[#EFE6D8] relative">
                      <img
                        src={combo.image}
                        alt={combo.title}
                        loading="lazy"
                        referrerPolicy="no-referrer"
                        onClick={() => onOpenLightbox(combo.image!, combo.title, combo.description)}
                        className="w-full h-full object-cover cursor-zoom-in transition-transform duration-700 hover:scale-105"
                      />
                    </div>
                  )}

                  <div className="p-3 sm:p-5 lg:p-6 flex-1 flex flex-col justify-between gap-3 sm:gap-5">
                    <div className="space-y-1 sm:space-y-2">
                      <p className="text-[10px] sm:text-xs text-[#686058] font-medium truncate">
                        <span className="text-[#C41E1E] font-semibold">{combo.servingNote}</span>
                        <span className="hidden sm:inline mx-2" aria-hidden="true">
                          ·
                        </span>
                        <span className="hidden sm:inline">Custom Portion</span>
                      </p>
                      <h3 className="font-display text-lg sm:text-2xl font-bold text-[#161412] leading-tight">
                        {combo.title}
                      </h3>
                      <p className="hidden sm:block text-sm text-[#4E4740] leading-relaxed">
                        {combo.description}
                      </p>
                    </div>

                    <div className="pt-2.5 sm:pt-4 border-t border-[#EAE2D6] flex flex-col sm:flex-row sm:items-center justify-between gap-2 sm:gap-3">
                      <button
                        type="button"
                        onClick={() => handleAddComboToTray(combo)}
                        className="text-[11px] sm:text-xs font-semibold uppercase tracking-[0.1em] text-[#161412] hover:text-[#C41E1E] transition-colors cursor-pointer text-left"
                      >
                        + Add Pairing
                      </button>
                      <button
                        type="button"
                        onClick={() => onSelectComboEnquiry(combo.title)}
                        className="inline-flex items-center justify-center gap-1 px-2.5 sm:px-3.5 py-1.5 sm:py-2 text-[11px] sm:text-xs font-semibold uppercase tracking-[0.1em] bg-[#C41E1E] hover:bg-[#DC2626] text-white transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                      >
                        <span>Enquire</span>
                        <ArrowUpRight className="w-3 h-3 sm:w-3.5 sm:h-3.5" aria-hidden="true" />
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
