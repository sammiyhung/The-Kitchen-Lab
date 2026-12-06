import { useKitchen } from '../context/KitchenContext';
import { BrandLogoSeal } from './BrandLogoSeal';

export function Footer() {
  const { categories, contactProfile, setIsAdminOpen } = useKitchen();
  const publishedCategories = categories.filter((c) => c.published);

  return (
    <footer className="relative bg-[#FAF6EF] text-[#161412] border-t border-[#E5DDD0]">
      {/* Subtle Curved Transition Accent */}
      <div
        aria-hidden="true"
        className="w-full overflow-hidden leading-none bg-[#F3ECE0]"
      >
        <svg
          viewBox="0 0 1440 42"
          preserveAspectRatio="none"
          className="w-full h-6 sm:h-10 fill-[#FAF6EF]"
        >
          <path d="M0,42 L1440,42 L1440,10 C1080,44 360,0 0,26 Z" />
        </svg>
      </div>

      <div className="max-w-[1440px] mx-auto px-4 sm:px-8 lg:px-12 pt-8 pb-10 sm:pb-14">
        <div className="grid grid-cols-2 lg:grid-cols-12 gap-6 sm:gap-10 pb-10 border-b border-[#E5DDD0]">
          {/* Brand Column featuring Transparent Kitchen Lab Logo */}
          <div className="col-span-2 lg:col-span-4 space-y-4">
            <div className="flex items-center gap-3.5">
              <BrandLogoSeal size="md" className="sm:hidden" />
              <BrandLogoSeal size="lg" className="hidden sm:block" />
              <div>
                <p className="font-display text-xl sm:text-2xl font-bold tracking-wide text-[#161412]">
                  THE KITCHEN LAB
                </p>
                <p className="text-[11px] sm:text-xs uppercase tracking-[0.16em] text-[#C41E1E] font-semibold">
                  Where Nigerian Flavours Come Alive
                </p>
              </div>
            </div>
            <p className="text-xs sm:text-sm text-[#4E4740] leading-relaxed max-w-sm">
              A contemporary Nigerian culinary studio crafting heritage soups, rice dishes,
              celebration cakes, pastries, small chops, shawarma, barbecue, parfaits, and event
              trays.
            </p>
            <button
              type="button"
              onClick={() => setIsAdminOpen(true)}
              className="text-xs uppercase tracking-[0.14em] font-semibold text-[#161412] hover:text-[#C41E1E] underline underline-offset-4 transition-colors cursor-pointer"
            >
              Business Catalogue &amp; Profile Manager
            </button>
          </div>

          {/* Navigation Links (1 of 2 side-by-side columns on Mobile) */}
          <div className="col-span-1 lg:col-span-2 space-y-2.5">
            <h3 className="text-[11px] sm:text-xs uppercase tracking-[0.18em] text-[#686058] font-bold">
              Explore
            </h3>
            <ul className="space-y-1.5 text-xs sm:text-sm text-[#36312C]">
              <li>
                <a href="#brand-story" className="hover:text-[#C41E1E] transition-colors">
                  Our Story
                </a>
              </li>
              <li>
                <a href="#signatures" className="hover:text-[#C41E1E] transition-colors">
                  Signature Dishes
                </a>
              </li>
              <li>
                <a href="#menu" className="hover:text-[#C41E1E] transition-colors">
                  Full Menu
                </a>
              </li>
              <li>
                <a href="#combinations" className="hover:text-[#C41E1E] transition-colors">
                  Food Combinations
                </a>
              </li>
              <li>
                <a href="#gallery" className="hover:text-[#C41E1E] transition-colors">
                  Gallery
                </a>
              </li>
              <li>
                <a href="#enquire" className="hover:text-[#C41E1E] transition-colors">
                  Order &amp; Enquire
                </a>
              </li>
            </ul>
          </div>

          {/* Active Categories (2 of 2 side-by-side columns on Mobile) */}
          <div className="col-span-1 lg:col-span-3 space-y-2.5">
            <h3 className="text-[11px] sm:text-xs uppercase tracking-[0.18em] text-[#686058] font-bold">
              Menu Categories
            </h3>
            <ul className="space-y-1.5 text-xs sm:text-sm text-[#4E4740]">
              {publishedCategories.slice(0, 7).map((cat) => (
                <li key={cat.id}>
                  <a href="#menu" className="hover:text-[#C41E1E] transition-colors">
                    {cat.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact & Socials */}
          <div className="col-span-2 lg:col-span-3 space-y-2.5">
            <h3 className="text-[11px] sm:text-xs uppercase tracking-[0.18em] text-[#686058] font-bold">
              Studio Contact
            </h3>
            <div className="grid grid-cols-2 lg:grid-cols-1 gap-2 text-xs sm:text-sm text-[#4E4740]">
              <p>{contactProfile.phone || 'Phone: Editable'}</p>
              <p>{contactProfile.email || 'Email: Editable'}</p>
              <p>{contactProfile.address || 'Address: Editable'}</p>
              <p>{contactProfile.openingHours || 'Hours: Editable'}</p>
            </div>
          </div>
        </div>

        <div className="pt-5 flex flex-col sm:flex-row items-center justify-between gap-2 text-xs text-[#686058]">
          <p>© {new Date().getFullYear()} THE KITCHEN LAB. All rights reserved.</p>
          <p>Authentic Nigerian Cuisine · Contemporary Culinary Studio</p>
        </div>
      </div>
    </footer>
  );
}
