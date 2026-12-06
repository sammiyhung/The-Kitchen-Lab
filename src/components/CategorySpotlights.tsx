import { ArrowLeft, ArrowRight, Plus } from 'lucide-react';
import { motion } from 'motion/react';
import { useRef, useState } from 'react';
import { useKitchen } from '../context/KitchenContext';
import { STUDIO_IMAGES } from '../data/kitchenCatalogue';
import { ClipImageReveal, RevealBlock, TiltCard3D } from './MotionPrimitives';

interface CategorySpotlightsProps {
  onOpenLightbox: (src: string, title: string, caption: string) => void;
  onJumpToCategory: (categoryId: string, pathId?: 'everyday' | 'snacks' | 'catering') => void;
  onPreselectEnquiry: (label: string) => void;
}

const GRILL_SLIDER_ITEMS = [
  {
    id: 'small-chops',
    itemId: 'nigerian-party-small-chops',
    tag: 'Party Favourites',
    title: 'Nigerian Small Chops',
    subtitle: 'Golden puff-puff, beef samosas, spring rolls, mosa & peppered cuts.',
    image: STUDIO_IMAGES.smallChopsGrill,
    categoryId: 'small-chops',
  },
  {
    id: 'shawarma',
    itemId: 'nigerian-gourmet-shawarma',
    tag: 'Toasted Wraps',
    title: 'Chicken, Beef & Mixed Shawarma',
    subtitle: 'Char-toasted flatbread loaded with spiced protein, crisp slaw & signature sauce.',
    image: STUDIO_IMAGES.smallChopsGrill,
    categoryId: 'shawarma',
  },
  {
    id: 'barbecue',
    itemId: 'charcoal-barbecue-grills',
    tag: 'Open-Flame Grill',
    title: 'Barbecue Catfish, Suya & Wings',
    subtitle: 'Smoky glazed chicken wings, suya-spiced skewers, grilled turkey & whole catfish.',
    image: STUDIO_IMAGES.smallChopsGrill,
    categoryId: 'barbecue-grills',
  },
  {
    id: 'jollof-grill',
    itemId: 'smoky-jollof-rice',
    tag: 'Firewood & Grill',
    title: 'Smoky Jollof & Grilled Croaker',
    subtitle: 'Party jollof and native palm-oil rice paired with charcoal-grilled croaker & turkey.',
    image: STUDIO_IMAGES.jollofNative,
    categoryId: 'rice-dishes',
  },
];

const PATISSERIE_SPOTLIGHTS = [
  {
    title: 'Celebration & Wedding Cakes',
    copy: 'Birthday, anniversary, themed, customised, and mini cakes with smooth buttercream.',
    categoryId: 'cakes',
  },
  {
    title: 'Pastries & Baked Treats',
    copy: 'Meat pies, chicken pies, sausage rolls, doughnuts, brownies, puff-puff & chin chin.',
    categoryId: 'pastries',
  },
  {
    title: 'Fresh Artisan Yoghurt',
    copy: 'Velvety chilled yoghurt drinks in unsweetened, vanilla, strawberry & tropical blends.',
    categoryId: 'yoghurt',
  },
  {
    title: 'Layered Cake & Fruit Parfait',
    copy: 'Crystal dessert cups stacked with yoghurt, red-velvet sponge & fresh tropical fruit.',
    categoryId: 'cake-fruit-parfait',
  },
];

const CATERING_PATHWAYS = [
  {
    index: '01',
    title: 'Individual Food Boxes',
    detail: 'Ready-to-enjoy sealed meal bowls, lunch packs & solo small chops boxes.',
    enquiryLabel: 'Individual Food Box Order',
  },
  {
    index: '02',
    title: 'Family Food Trays',
    detail: 'Abundant sharing platters combining rice, grilled proteins, swallows & sides.',
    enquiryLabel: 'Family Food Tray Order',
  },
  {
    index: '03',
    title: 'Corporate Meal Packages',
    detail: 'Recurring office lunches, executive meetings & branded corporate food boxes.',
    enquiryLabel: 'Corporate Meal Package Enquiry',
  },
  {
    index: '04',
    title: 'Weddings & Event Catering',
    detail: 'Full-service event, outdoor, celebration, dessert platter & seasonal menus.',
    enquiryLabel: 'Event & Wedding Catering Enquiry',
  },
];

export function CategorySpotlights({
  onOpenLightbox,
  onJumpToCategory,
  onPreselectEnquiry,
}: CategorySpotlightsProps) {
  const { menuItems, categories, addToBag } = useKitchen();
  const sliderTrackRef = useRef<HTMLDivElement>(null);
  const [activeSlide, setActiveSlide] = useState(0);

  const scrollSlider = (dir: -1 | 1) => {
    const next = Math.max(0, Math.min(GRILL_SLIDER_ITEMS.length - 1, activeSlide + dir));
    setActiveSlide(next);
    if (sliderTrackRef.current) {
      const child = sliderTrackRef.current.children[next] as HTMLElement | undefined;
      child?.scrollIntoView({ behavior: 'smooth', block: 'nearest', inline: 'start' });
    }
  };

  const handleQuickAddById = (itemId: string) => {
    const found = menuItems.find((m) => m.id === itemId);
    if (!found) return;
    const catName = categories.find((c) => c.id === found.categoryId)?.name || 'Offering';
    addToBag({
      itemId: found.id,
      name: found.name,
      categoryName: catName,
      quantity: 1,
      selectedVariation: found.variations[0],
      selectedAddOns: [],
      unitPriceNaira: found.samplePriceNaira,
      priceMode: found.priceMode,
      portionSize: found.portionSize,
    });
  };

  return (
    <>
      {/* ENERGETIC HORIZONTAL SLIDER: SMALL CHOPS, SHAWARMA & BARBECUE */}
      <section className="bg-white text-[#161412] py-12 sm:py-18 lg:py-24 border-b border-[#E5DDD0] overflow-hidden">
        <div className="max-w-[1440px] mx-auto px-4 sm:px-8 lg:px-12">
          <div className="flex items-end justify-between gap-4 mb-6 sm:mb-10">
            <RevealBlock direction="left" className="max-w-2xl space-y-1.5 sm:space-y-2.5">
              <p className="text-[11px] sm:text-xs uppercase tracking-[0.22em] text-[#C41E1E] font-semibold">
                Grill, Wraps &amp; Party Craft
              </p>
              <h2 className="font-display text-[clamp(1.75rem,3.8vw,3.3rem)] font-bold leading-tight text-[#161412]">
                Small Chops, Shawarma &amp; Barbecue
              </h2>
            </RevealBlock>

            <div className="flex items-center gap-2 shrink-0">
              <button
                type="button"
                aria-label="Previous grill spotlight"
                onClick={() => scrollSlider(-1)}
                className="w-9 h-9 sm:w-11 sm:h-11 border border-[#D8CEBF] hover:border-[#C41E1E] hover:bg-[#C41E1E] hover:text-white flex items-center justify-center transition-colors cursor-pointer"
              >
                <ArrowLeft className="w-4 h-4" />
              </button>
              <button
                type="button"
                aria-label="Next grill spotlight"
                onClick={() => scrollSlider(1)}
                className="w-9 h-9 sm:w-11 sm:h-11 border border-[#D8CEBF] hover:border-[#C41E1E] hover:bg-[#C41E1E] hover:text-white flex items-center justify-center transition-colors cursor-pointer"
              >
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>

          <div
            ref={sliderTrackRef}
            className="flex gap-4 sm:gap-6 overflow-x-auto snap-x snap-mandatory pb-3 scroll-smooth -mx-4 px-4 sm:mx-0 sm:px-0"
          >
            {GRILL_SLIDER_ITEMS.map((slide, idx) => (
              <motion.article
                key={slide.id}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.45, delay: idx * 0.05 }}
                className={`snap-start shrink-0 w-[72vw] sm:w-[340px] lg:w-[460px] bg-[#FAF6EF] border border-[#E5DDD0] flex flex-col justify-between ${
                  idx % 2 === 1 ? 'lg:mt-6' : ''
                }`}
              >
                <div className="aspect-[16/11] sm:aspect-[4/3] overflow-hidden relative group bg-[#EFE6D8]">
                  <img
                    src={slide.image}
                    alt={slide.title}
                    loading="lazy"
                    referrerPolicy="no-referrer"
                    onClick={() => onOpenLightbox(slide.image, slide.title, slide.subtitle)}
                    className="w-full h-full object-cover cursor-zoom-in transition-transform duration-700 group-hover:scale-105"
                  />
                </div>
                <div className="p-4 sm:p-6 space-y-3">
                  <div>
                    <p className="text-[10px] sm:text-[11px] uppercase tracking-[0.18em] text-[#C41E1E] font-semibold">
                      0{idx + 1} · {slide.tag}
                    </p>
                    <h3 className="mt-1 font-display text-xl sm:text-2xl font-bold text-[#161412]">
                      {slide.title}
                    </h3>
                    <p className="mt-1 text-xs sm:text-sm text-[#4E4740] leading-relaxed line-clamp-2">
                      {slide.subtitle}
                    </p>
                  </div>

                  <div className="pt-2.5 border-t border-[#E5DDD0] flex items-center justify-between gap-2">
                    <button
                      type="button"
                      onClick={() => onJumpToCategory(slide.categoryId, 'snacks')}
                      className="text-[11px] sm:text-xs font-semibold uppercase tracking-[0.1em] text-[#161412] underline underline-offset-4 hover:text-[#C41E1E] cursor-pointer"
                    >
                      Explore
                    </button>
                    <button
                      type="button"
                      onClick={() => handleQuickAddById(slide.itemId)}
                      className="inline-flex items-center gap-1 px-3 py-1.5 bg-[#C41E1E] hover:bg-[#DC2626] text-white text-[11px] sm:text-xs font-semibold uppercase tracking-wider transition-colors cursor-pointer"
                    >
                      <Plus className="w-3.5 h-3.5" aria-hidden="true" />
                      <span>Add</span>
                    </button>
                  </div>
                </div>
              </motion.article>
            ))}
          </div>
        </div>
      </section>

      {/* BRIGHT PATISSERIE, YOGHURT & PARFAIT EDITORIAL */}
      <section className="bg-[#FAF6EF] text-[#161412] py-12 sm:py-18 lg:py-28 border-b border-[#E5DDD0]">
        <div className="max-w-[1440px] mx-auto px-4 sm:px-8 lg:px-12">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 sm:gap-10 lg:gap-12 items-center">
            <div className="lg:col-span-6 relative">
              <ClipImageReveal>
                <TiltCard3D
                  intensity={5}
                  className="bg-white p-2 sm:p-3.5 border border-[#E5DDD0] shadow-lg shadow-black/8"
                >
                  <div className="aspect-[16/10] sm:aspect-[4/3] overflow-hidden">
                    <img
                      src={STUDIO_IMAGES.cakeParfait}
                      alt="Sculpted ivory and crimson celebration cake alongside layered fruit and red velvet yoghurt parfaits"
                      loading="lazy"
                      referrerPolicy="no-referrer"
                      onClick={() =>
                        onOpenLightbox(
                          STUDIO_IMAGES.cakeParfait,
                          'Patisserie, Yoghurt & Layered Parfait',
                          'Bespoke celebration cakes alongside crystal dessert cups layered with yoghurt, sponge crumb, and fresh tropical fruit.'
                        )
                      }
                      className="w-full h-full object-cover cursor-zoom-in transition-transform duration-700 hover:scale-105"
                    />
                  </div>
                </TiltCard3D>
              </ClipImageReveal>
            </div>

            <div className="lg:col-span-6 space-y-5 sm:space-y-8">
              <RevealBlock direction="right">
                <p className="text-[11px] sm:text-xs uppercase tracking-[0.22em] text-[#C41E1E] font-semibold">
                  Bakery, Dairy &amp; Desserts
                </p>
                <h2 className="mt-1.5 font-display text-[clamp(1.85rem,3.8vw,3.4rem)] font-bold leading-tight text-[#161412]">
                  Cakes, Pastries, Yoghurt &amp; Fruit Parfaits
                </h2>
                <p className="mt-2 text-sm sm:text-base text-[#4E4740] leading-relaxed">
                  Crafted in small batches for everyday indulgence, celebratory tables, and thoughtful
                  gifting.
                </p>
              </RevealBlock>

              {/* Always 2-Column on Mobile, Tablet & Desktop */}
              <div className="grid grid-cols-2 gap-3 sm:gap-4">
                {PATISSERIE_SPOTLIGHTS.map((card, i) => (
                  <RevealBlock key={card.categoryId} delay={i * 0.04}>
                    <button
                      type="button"
                      onClick={() => onJumpToCategory(card.categoryId, 'snacks')}
                      className="w-full h-full text-left p-3.5 sm:p-5 bg-white border border-[#E5DDD0] hover:border-[#C41E1E] transition-colors flex flex-col justify-between gap-2.5 cursor-pointer group"
                    >
                      <div>
                        <h3 className="font-display text-lg sm:text-xl font-bold text-[#161412] group-hover:text-[#C41E1E] transition-colors leading-tight">
                          {card.title}
                        </h3>
                        <p className="mt-1 text-[11px] sm:text-sm text-[#5E564E] leading-relaxed line-clamp-3">
                          {card.copy}
                        </p>
                      </div>
                      <span className="text-[10px] sm:text-[11px] font-semibold uppercase tracking-[0.14em] text-[#C41E1E]">
                        View →
                      </span>
                    </button>
                  </RevealBlock>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* FOOD TRAYS, FOOD BOXES & CATERING PATHWAYS */}
      <section className="bg-[#F3ECE0] text-[#161412] py-12 sm:py-18 lg:py-24 border-b border-[#E2D8C8]">
        <div className="max-w-[1440px] mx-auto px-4 sm:px-8 lg:px-12">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 sm:gap-8 items-end pb-6 sm:pb-10 border-b border-[#DDD2C2]">
            <RevealBlock direction="left" className="lg:col-span-7 space-y-1.5 sm:space-y-2.5">
              <p className="text-[11px] sm:text-xs uppercase tracking-[0.22em] text-[#C41E1E] font-semibold">
                Sharing, Gifting &amp; Occasions
              </p>
              <h2 className="font-display text-[clamp(1.85rem,3.8vw,3.4rem)] font-bold leading-tight text-[#161412]">
                Food Trays, Meal Boxes &amp; Event Catering
              </h2>
            </RevealBlock>
            <RevealBlock direction="right" className="lg:col-span-5">
              <p className="text-xs sm:text-base text-[#4E4740]">
                Clear pathways for solo executive lunches, family trays, office meal plans, weddings,
                outdoor gatherings, and seasonal food packages.
              </p>
            </RevealBlock>
          </div>

          {/* 2-Column Mobile / 4-Column Desktop Grid */}
          <div className="mt-6 sm:mt-10 grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-5">
            {CATERING_PATHWAYS.map((pathway, idx) => (
              <RevealBlock key={pathway.index} delay={idx * 0.04}>
                <div className="h-full bg-white border border-[#E5DDD0] p-4 sm:p-6 flex flex-col justify-between gap-4 hover:shadow-lg hover:shadow-black/5 transition-shadow">
                  <div className="space-y-1.5 sm:space-y-2.5">
                    <span className="font-display text-2xl sm:text-3xl font-bold text-[#C41E1E] tabular-nums">
                      {pathway.index}
                    </span>
                    <h3 className="font-display text-lg sm:text-2xl font-bold text-[#161412] leading-tight">
                      {pathway.title}
                    </h3>
                    <p className="text-xs sm:text-sm text-[#4E4740] leading-relaxed line-clamp-3">
                      {pathway.detail}
                    </p>
                  </div>

                  <button
                    type="button"
                    onClick={() => onPreselectEnquiry(pathway.enquiryLabel)}
                    className="w-full py-2 px-3 bg-[#FAF6EF] hover:bg-[#161412] hover:text-white border border-[#D8CEBF] text-[11px] sm:text-xs font-semibold uppercase tracking-[0.1em] text-[#161412] transition-colors cursor-pointer"
                  >
                    Enquire
                  </button>
                </div>
              </RevealBlock>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
