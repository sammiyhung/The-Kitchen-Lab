import { Menu, ShoppingBag, X } from 'lucide-react';
import { motion } from 'motion/react';
import { useEffect, useState } from 'react';
import { useKitchen } from '../context/KitchenContext';
import { BrandLogoSeal } from './BrandLogoSeal';
import { MagneticWrapper } from './MotionPrimitives';

const NAV_LINKS = [
  { id: 'signatures', label: 'Signature', href: '#signatures' },
  { id: 'menu', label: 'Menu', href: '#menu' },
  { id: 'experience', label: 'Experience', href: '#experience' },
  { id: 'gallery', label: 'Gallery', href: '#gallery' },
  { id: 'enquire', label: 'Enquire', href: '#enquire' },
];

export function Navbar() {
  const { orderBag, setIsBagOpen } = useKitchen();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState<string>('signatures');

  const totalItems = orderBag.reduce((sum, entry) => sum + entry.quantity, 0);

  useEffect(() => {
    const sections = NAV_LINKS.map((l) => document.getElementById(l.id)).filter(
      Boolean
    ) as HTMLElement[];

    if (sections.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActiveSection(entry.target.id);
          }
        });
      },
      { rootMargin: '-35% 0px -50% 0px', threshold: 0.05 }
    );

    sections.forEach((sec) => observer.observe(sec));
    return () => observer.disconnect();
  }, []);

  return (
    <header className="sticky top-0 z-40 bg-[#FAF6EF]/92 backdrop-blur-md border-b border-[#E5DDD0]">
      <div className="max-w-[1440px] mx-auto px-4 sm:px-8 lg:px-12 h-16 flex items-center justify-between gap-8">
        {/* Zone 1: Transparent Kitchen Lab Logo + Wordmark */}
        <a
          href="#top"
          className="flex items-center gap-3 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-[#C41E1E] focus-visible:outline-offset-4"
        >
          <BrandLogoSeal size="sm" />
          <span className="font-display text-lg sm:text-xl font-bold tracking-[0.06em] text-[#161412] whitespace-nowrap shrink-0">
            THE KITCHEN LAB
          </span>
        </a>

        {/* Zone 2: Clean Typography Nav Links with Active Section Indicator */}
        <nav
          aria-label="Primary Navigation"
          className="hidden md:flex items-center gap-7 text-sm font-medium text-[#686058]"
        >
          {NAV_LINKS.map((link) => {
            const isActive = activeSection === link.id;
            return (
              <a
                key={link.href}
                href={link.href}
                className={`relative py-1.5 whitespace-nowrap shrink-0 transition-colors ${
                  isActive ? 'text-[#161412] font-semibold' : 'hover:text-[#161412]'
                }`}
              >
                {link.label}
                {isActive && (
                  <motion.span
                    layoutId="nav-active-underline"
                    transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
                    className="absolute left-0 right-0 -bottom-0.5 h-[2px] bg-[#C41E1E]"
                  />
                )}
              </a>
            );
          })}
        </nav>

        {/* Zone 3: Magnetic Primary Action + Mobile Menu Trigger */}
        <div className="flex items-center gap-3 shrink-0">
          <MagneticWrapper>
            <button
              type="button"
              onClick={() => setIsBagOpen(true)}
              className="inline-flex items-center gap-2 px-4 py-2 bg-[#C41E1E] hover:bg-[#DC2626] text-white text-xs sm:text-sm font-semibold tracking-wide transition-colors whitespace-nowrap shrink-0 cursor-pointer shadow-sm focus-visible:outline-2 focus-visible:outline-[#161412] focus-visible:outline-offset-2"
            >
              <ShoppingBag className="w-4 h-4 shrink-0" aria-hidden="true" />
              <span>Order Tray</span>
              {totalItems > 0 && (
                <span className="tabular-nums font-bold">({totalItems})</span>
              )}
            </button>
          </MagneticWrapper>

          <button
            type="button"
            aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileMenuOpen}
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            className="md:hidden inline-flex items-center justify-center w-10 h-10 border border-[#D8CEBF] text-[#161412] hover:border-[#C41E1E] transition-colors cursor-pointer"
          >
            {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      {mobileMenuOpen && (
        <nav
          aria-label="Mobile Navigation"
          className="md:hidden bg-[#FAF6EF] border-t border-[#E5DDD0] px-4 py-4 flex flex-col gap-1"
        >
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              onClick={() => setMobileMenuOpen(false)}
              className={`py-3 px-2 text-sm font-medium border-b border-[#EAE2D6] transition-colors ${
                activeSection === link.id
                  ? 'text-[#C41E1E] font-semibold'
                  : 'text-[#161412] hover:text-[#C41E1E]'
              }`}
            >
              {link.label}
            </a>
          ))}
        </nav>
      )}
    </header>
  );
}
