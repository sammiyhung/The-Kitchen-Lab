import { ChevronDown, ChevronUp, Minus, Plus, Search, SlidersHorizontal } from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import { useEffect, useMemo, useState } from 'react';
import { useKitchen } from '../context/KitchenContext';
import { SHOPPING_PATHS } from '../data/kitchenCatalogue';
import { MenuItem, ShoppingPathId } from '../types/kitchen';
import { DishVisualPlate } from './DishVisualPlate';
import { RevealBlock, TiltCard3D } from './MotionPrimitives';

interface ExploreMenuSectionProps {
  onOpenLightbox: (src: string, title: string, caption: string) => void;
  externalCategorySelection?: { categoryId: string; pathId?: ShoppingPathId } | null;
}

function MenuCard({
  item,
  categoryName,
  onOpenLightbox,
}: {
  item: MenuItem;
  categoryName: string;
  onOpenLightbox: (src: string, title: string, caption: string) => void;
}) {
  const { addToBag, formatPriceDisplay } = useKitchen();
  const [selectedVariation, setSelectedVariation] = useState<string>(item.variations[0] || '');
  const [selectedAddOns, setSelectedAddOns] = useState<string[]>([]);
  const [qty, setQty] = useState(1);
  const [mobileOptionsOpen, setMobileOptionsOpen] = useState(false);

  const toggleAddOn = (addOn: string) => {
    setSelectedAddOns((prev) =>
      prev.includes(addOn) ? prev.filter((a) => a !== addOn) : [...prev, addOn]
    );
  };

  const handleAdd = () => {
    addToBag({
      itemId: item.id,
      name: item.name,
      categoryName,
      quantity: qty,
      selectedVariation: selectedVariation || undefined,
      selectedAddOns,
      unitPriceNaira: item.samplePriceNaira,
      priceMode: item.priceMode,
      portionSize: item.portionSize,
    });
    setQty(1);
  };

  const hasOptions = item.variations.length > 0 || item.addOns.length > 0;

  return (
    <TiltCard3D
      intensity={4}
      className="flex flex-col bg-white border border-[#E5DDD0] shadow-xs hover:shadow-xl hover:shadow-black/8"
    >
      <DishVisualPlate
        item={item}
        compact
        aspectClass="aspect-[4/3]"
        onClickImage={onOpenLightbox}
      />

      <div className="p-3 sm:p-5 lg:p-6 flex-1 flex flex-col justify-between gap-3 sm:gap-5">
        <div className="space-y-1.5 sm:space-y-3">
          {/* Unboxed Metadata with Typographic Separators */}
          <div className="flex flex-wrap items-center gap-x-1.5 gap-y-0.5 text-[10px] sm:text-xs text-[#686058]">
            <span className="text-[#C41E1E] font-semibold truncate max-w-[110px] sm:max-w-none">
              {categoryName}
            </span>
            <span aria-hidden="true" className="hidden sm:inline">
              ·
            </span>
            <span className="hidden sm:inline font-medium text-[#161412]">
              {item.availability}
            </span>
            {item.leadTime && (
              <>
                <span aria-hidden="true" className="hidden md:inline">
                  ·
                </span>
                <span className="hidden md:inline">{item.leadTime}</span>
              </>
            )}
          </div>

          <h3 className="font-display text-lg sm:text-2xl font-bold text-[#161412] leading-tight sm:leading-snug">
            {item.name}
          </h3>

          <p className="text-[11px] sm:text-sm text-[#4E4740] leading-relaxed line-clamp-2 sm:line-clamp-none">
            {item.description}
          </p>

          {/* Compact Toggle for Variations & Add-ons on Narrow Mobile */}
          {hasOptions && (
            <button
              type="button"
              onClick={() => setMobileOptionsOpen((prev) => !prev)}
              className="sm:hidden w-full flex items-center justify-between py-1.5 px-2.5 bg-[#FAF6EF] border border-[#E5DDD0] text-[11px] font-semibold text-[#161412] cursor-pointer"
            >
              <span className="truncate">
                {selectedVariation || 'Customise options'}
              </span>
              {mobileOptionsOpen ? (
                <ChevronUp className="w-3.5 h-3.5 text-[#C41E1E] shrink-0" />
              ) : (
                <ChevronDown className="w-3.5 h-3.5 text-[#C41E1E] shrink-0" />
              )}
            </button>
          )}

          {/* Variations & Add-ons (Always visible on sm+, toggleable on < sm) */}
          <div className={`${mobileOptionsOpen ? 'block' : 'hidden'} sm:block space-y-2.5 pt-1`}>
            {item.variations.length > 0 && (
              <div className="space-y-1">
                <label
                  htmlFor={`var-${item.id}`}
                  className="block text-[10px] sm:text-[11px] uppercase tracking-[0.14em] text-[#686058] font-semibold"
                >
                  Variation / Style
                </label>
                <select
                  id={`var-${item.id}`}
                  value={selectedVariation}
                  onChange={(e) => setSelectedVariation(e.target.value)}
                  className="w-full bg-[#FAF6EF] border border-[#DDD2C2] text-xs sm:text-sm text-[#161412] px-2.5 sm:px-3 py-1.5 sm:py-2 focus:outline-none focus:border-[#C41E1E]"
                >
                  {item.variations.map((v) => (
                    <option key={v} value={v}>
                      {v}
                    </option>
                  ))}
                </select>
              </div>
            )}

            {item.addOns.length > 0 && (
              <div className="space-y-1">
                <p className="text-[10px] sm:text-[11px] uppercase tracking-[0.14em] text-[#686058] font-semibold">
                  Optional Add-ons
                </p>
                <div className="flex flex-wrap gap-1.5 sm:gap-2">
                  {item.addOns.map((addOn) => {
                    const active = selectedAddOns.includes(addOn);
                    return (
                      <button
                        key={addOn}
                        type="button"
                        onClick={() => toggleAddOn(addOn)}
                        className={`px-2 py-0.5 sm:px-2.5 sm:py-1 text-[10px] sm:text-xs border transition-colors cursor-pointer ${
                          active
                            ? 'bg-[#C41E1E] border-[#C41E1E] text-white font-medium'
                            : 'bg-[#FAF6EF] border-[#DDD2C2] text-[#4E4740] hover:border-[#161412] hover:text-[#161412]'
                        }`}
                      >
                        {active ? `✓ ${addOn}` : `+ ${addOn}`}
                      </button>
                    );
                  })}
                </div>
              </div>
            )}
          </div>
        </div>

        <div className="pt-2.5 sm:pt-4 border-t border-[#EAE2D6] space-y-2.5 sm:space-y-3">
          <div className="flex flex-col sm:flex-row sm:items-baseline justify-between gap-0.5 sm:gap-3">
            <span className="text-xs sm:text-sm font-bold tabular-nums text-[#161412]">
              {formatPriceDisplay(item)}
            </span>
            <span className="text-[10px] sm:text-xs text-[#686058] tabular-nums truncate">
              {item.portionSize}
            </span>
          </div>

          <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-2 sm:gap-3">
            <div className="inline-flex items-center justify-between sm:justify-start border border-[#D8CEBF] bg-[#FAF6EF]">
              <button
                type="button"
                aria-label={`Decrease quantity for ${item.name}`}
                onClick={() => setQty((q) => Math.max(1, q - 1))}
                className="w-8 sm:w-9 h-8 sm:h-9 inline-flex items-center justify-center text-[#161412] hover:text-[#C41E1E] cursor-pointer"
              >
                <Minus className="w-3 h-3 sm:w-3.5 sm:h-3.5" />
              </button>
              <span className="w-7 sm:w-8 text-center text-xs font-bold tabular-nums text-[#161412]">
                {qty}
              </span>
              <button
                type="button"
                aria-label={`Increase quantity for ${item.name}`}
                onClick={() => setQty((q) => q + 1)}
                className="w-8 sm:w-9 h-8 sm:h-9 inline-flex items-center justify-center text-[#161412] hover:text-[#C41E1E] cursor-pointer"
              >
                <Plus className="w-3 h-3 sm:w-3.5 sm:h-3.5" />
              </button>
            </div>

            <button
              type="button"
              onClick={handleAdd}
              className="flex-1 h-8 sm:h-9 px-3 sm:px-4 bg-[#C41E1E] hover:bg-[#DC2626] text-white text-[11px] sm:text-xs font-semibold uppercase tracking-[0.1em] sm:tracking-[0.12em] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              <span className="sm:hidden">Add to Tray</span>
              <span className="hidden sm:inline">Add to Order Tray</span>
            </button>
          </div>
        </div>
      </div>
    </TiltCard3D>
  );
}

export function ExploreMenuSection({
  onOpenLightbox,
  externalCategorySelection,
}: ExploreMenuSectionProps) {
  const { categories, menuItems, setIsAdminOpen } = useKitchen();
  const [activePath, setActivePath] = useState<'all' | ShoppingPathId>('all');
  const [activeCategoryId, setActiveCategoryId] = useState<string>('all');
  const [searchQuery, setSearchQuery] = useState('');

  useEffect(() => {
    if (externalCategorySelection) {
      if (externalCategorySelection.pathId) {
        setActivePath(externalCategorySelection.pathId);
      }
      setActiveCategoryId(externalCategorySelection.categoryId);
    }
  }, [externalCategorySelection]);

  const publishedCategories = useMemo(
    () => categories.filter((c) => c.published),
    [categories]
  );

  const visibleCategories = useMemo(() => {
    if (activePath === 'all') return publishedCategories;
    return publishedCategories.filter((c) => c.path === activePath);
  }, [publishedCategories, activePath]);

  const handleSelectPath = (path: 'all' | ShoppingPathId) => {
    setActivePath(path);
    setActiveCategoryId('all');
  };

  const filteredItems = useMemo(() => {
    const publishedCatIds = new Set(publishedCategories.map((c) => c.id));
    const q = searchQuery.trim().toLowerCase();

    return menuItems.filter((item) => {
      if (!item.published || !publishedCatIds.has(item.categoryId)) return false;
      if (activePath !== 'all' && item.path !== activePath) return false;
      if (activeCategoryId !== 'all' && item.categoryId !== activeCategoryId) return false;
      if (!q) return true;
      return (
        item.name.toLowerCase().includes(q) ||
        item.description.toLowerCase().includes(q) ||
        item.subcategory.toLowerCase().includes(q) ||
        item.variations.some((v) => v.toLowerCase().includes(q))
      );
    });
  }, [menuItems, publishedCategories, activePath, activeCategoryId, searchQuery]);

  const getCategoryName = (catId: string) =>
    categories.find((c) => c.id === catId)?.name || '';

  return (
    <section
      id="menu"
      className="bg-white text-[#161412] py-12 sm:py-18 lg:py-28 border-b border-[#E5DDD0]"
    >
      <div className="max-w-[1440px] mx-auto px-4 sm:px-8 lg:px-12">
        {/* Header & Admin Studio Trigger */}
        <RevealBlock className="flex flex-col lg:flex-row lg:items-end justify-between gap-4 sm:gap-6 pb-6 sm:pb-10 border-b border-[#E5DDD0]">
          <div className="max-w-2xl space-y-2 sm:space-y-3">
            <p className="text-[11px] sm:text-xs uppercase tracking-[0.22em] text-[#C41E1E] font-semibold">
              Interactive Culinary Catalogue
            </p>
            <h2 className="font-display text-[clamp(1.9rem,4vw,3.6rem)] font-bold leading-tight text-[#161412]">
              Explore Our Menu
            </h2>
            <p className="text-xs sm:text-base text-[#4E4740] leading-relaxed">
              Browse across Everyday Meals, Snacks &amp; Treats, and Events &amp; Catering, select
              variations and add-ons, and combine items into one enquiry.
            </p>
          </div>

          <button
            type="button"
            onClick={() => setIsAdminOpen(true)}
            className="inline-flex items-center gap-2 self-start lg:self-auto px-3.5 sm:px-4 py-2 sm:py-2.5 border border-[#D8CEBF] hover:border-[#C41E1E] text-[11px] sm:text-xs font-semibold uppercase tracking-[0.12em] text-[#161412] bg-[#FAF6EF] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            <SlidersHorizontal className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-[#C41E1E]" aria-hidden="true" />
            <span>Manage Catalogue</span>
          </button>
        </RevealBlock>

        {/* Three Prominent Shopping Paths — 2x2 on Mobile & Tablet, 4-Across on Desktop */}
        <div className="mt-5 sm:mt-8 grid grid-cols-2 lg:grid-cols-4 gap-2.5 sm:gap-3">
          <button
            type="button"
            onClick={() => handleSelectPath('all')}
            className={`relative text-left p-3.5 sm:p-5 border transition-colors cursor-pointer ${
              activePath === 'all'
                ? 'border-[#C41E1E] text-white'
                : 'bg-[#FAF6EF] border-[#E5DDD0] hover:border-[#161412] text-[#161412]'
            }`}
          >
            {activePath === 'all' && (
              <motion.div
                layoutId="shopping-path-bg"
                transition={{ duration: 0.28, ease: [0.16, 1, 0.3, 1] }}
                className="absolute inset-0 bg-[#C41E1E]"
              />
            )}
            <div className="relative z-10">
              <p className="text-xs sm:text-sm font-semibold uppercase tracking-wider">
                All Offerings
              </p>
              <p
                className={`hidden sm:block mt-1 text-xs leading-relaxed ${
                  activePath === 'all' ? 'text-white/90' : 'text-[#5E564E]'
                }`}
              >
                Complete Kitchen Lab catalogue across every culinary service.
              </p>
            </div>
          </button>

          {SHOPPING_PATHS.map((path) => {
            const active = activePath === path.id;
            return (
              <button
                key={path.id}
                type="button"
                onClick={() => handleSelectPath(path.id)}
                className={`relative text-left p-3.5 sm:p-5 border transition-colors cursor-pointer ${
                  active
                    ? 'border-[#C41E1E] text-white'
                    : 'bg-[#FAF6EF] border-[#E5DDD0] hover:border-[#161412] text-[#161412]'
                }`}
              >
                {active && (
                  <motion.div
                    layoutId="shopping-path-bg"
                    transition={{ duration: 0.28, ease: [0.16, 1, 0.3, 1] }}
                    className="absolute inset-0 bg-[#C41E1E]"
                  />
                )}
                <div className="relative z-10">
                  <p className="text-xs sm:text-sm font-semibold uppercase tracking-wider">
                    {path.label}
                  </p>
                  <p
                    className={`hidden sm:block mt-1 text-xs leading-relaxed ${
                      active ? 'text-white/90' : 'text-[#5E564E]'
                    }`}
                  >
                    {path.subtitle}
                  </p>
                </div>
              </button>
            );
          })}
        </div>

        {/* Animated Category Filter Strip + Live Search */}
        <div className="mt-5 sm:mt-8 flex flex-col lg:flex-row lg:items-center justify-between gap-3 sm:gap-4 pb-4 sm:pb-6 border-b border-[#E5DDD0]">
          <div className="flex items-center gap-2 overflow-x-auto pb-1.5 lg:pb-0 -mx-4 px-4 sm:mx-0 sm:px-0">
            <button
              type="button"
              onClick={() => setActiveCategoryId('all')}
              className={`px-3 sm:px-3.5 py-1.5 sm:py-2 text-[11px] sm:text-xs font-semibold whitespace-nowrap shrink-0 border transition-colors cursor-pointer ${
                activeCategoryId === 'all'
                  ? 'bg-[#161412] text-white border-[#161412]'
                  : 'bg-[#FAF6EF] text-[#4E4740] border-[#E5DDD0] hover:border-[#161412] hover:text-[#161412]'
              }`}
            >
              All Categories
            </button>

            {visibleCategories.map((cat) => (
              <button
                key={cat.id}
                type="button"
                onClick={() => setActiveCategoryId(cat.id)}
                className={`px-3 sm:px-3.5 py-1.5 sm:py-2 text-[11px] sm:text-xs font-semibold whitespace-nowrap shrink-0 border transition-colors cursor-pointer ${
                  activeCategoryId === cat.id
                    ? 'bg-[#161412] text-white border-[#161412]'
                    : 'bg-[#FAF6EF] text-[#4E4740] border-[#E5DDD0] hover:border-[#161412] hover:text-[#161412]'
                }`}
              >
                {cat.name}
              </button>
            ))}
          </div>

          <div className="relative w-full lg:w-80 shrink-0">
            <Search
              className="w-4 h-4 text-[#686058] absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none"
              aria-hidden="true"
            />
            <input
              type="search"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search soups, cakes, trays, grills..."
              aria-label="Search menu items"
              className="w-full pl-10 pr-4 py-2 sm:py-2.5 bg-[#FAF6EF] border border-[#D8CEBF] text-xs sm:text-sm text-[#161412] placeholder:text-[#8A8178] focus:outline-none focus:border-[#C41E1E]"
            />
          </div>
        </div>

        {/* 2-Column Mobile / 2-Column Tablet / 3-Column Desktop Product Grid */}
        {filteredItems.length === 0 ? (
          <div className="py-12 text-center border border-[#E5DDD0] bg-[#FAF6EF] mt-6 px-4">
            <p className="font-display text-2xl font-bold text-[#161412]">
              No matching offerings in this view.
            </p>
            <p className="mt-2 text-xs sm:text-sm text-[#5E564E]">
              Try clearing your search term, switching shopping paths, or publishing hidden
              categories inside the Catalogue Manager.
            </p>
          </div>
        ) : (
          <AnimatePresence mode="wait">
            <motion.div
              key={`${activePath}-${activeCategoryId}-${searchQuery}`}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -6 }}
              transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
              className="mt-6 sm:mt-8 grid grid-cols-2 md:grid-cols-2 lg:grid-cols-3 gap-3 sm:gap-6 lg:gap-8"
            >
              {filteredItems.map((item) => (
                <MenuCard
                  key={item.id}
                  item={item}
                  categoryName={getCategoryName(item.categoryId)}
                  onOpenLightbox={onOpenLightbox}
                />
              ))}
            </motion.div>
          </AnimatePresence>
        )}
      </div>
    </section>
  );
}
