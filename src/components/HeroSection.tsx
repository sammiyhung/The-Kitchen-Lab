import { ArrowDown, ArrowRight } from 'lucide-react';
import { motion, useReducedMotion, useScroll, useTransform } from 'motion/react';
import { useRef } from 'react';
import { STUDIO_IMAGES } from '../data/kitchenCatalogue';
import { BrandLogoSeal } from './BrandLogoSeal';
import { MagneticWrapper } from './MotionPrimitives';

export function HeroSection() {
  const prefersReduced = useReducedMotion();
  const containerRef = useRef<HTMLElement>(null);

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start start', 'end start'],
  });

  const mainPhotoY = useTransform(scrollYProgress, [0, 1], [0, prefersReduced ? 0 : 75]);
  const floatPhotoY = useTransform(scrollYProgress, [0, 1], [0, prefersReduced ? 0 : -55]);
  const titleX = useTransform(scrollYProgress, [0, 1], [0, prefersReduced ? 0 : -32]);

  return (
    <section
      id="top"
      ref={containerRef}
      className="relative overflow-hidden bg-[#FAF6EF] text-[#161412] pt-5 sm:pt-12 pb-16 sm:pb-24 lg:pb-32"
    >
      <div className="max-w-[1440px] mx-auto px-4 sm:px-8 lg:px-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 sm:gap-10 lg:gap-8 items-center">
          {/* Left Editorial Typography & Compact Mobile Header */}
          <div className="lg:col-span-6 relative z-20 space-y-4 sm:space-y-6 lg:pr-6">
            <motion.div
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
              className="flex items-center gap-3 sm:gap-4"
            >
              <BrandLogoSeal size="sm" className="sm:hidden" />
              <BrandLogoSeal size="md" className="hidden sm:block" />
              <p className="text-[11px] sm:text-xs uppercase tracking-[0.18em] sm:tracking-[0.22em] text-[#686058] font-semibold">
                Nigerian Culinary Studio · Taste · Savour · Smile
              </p>
            </motion.div>

            <motion.div style={{ x: titleX }}>
              <motion.h1
                initial={{ opacity: 0, y: 24 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.7, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
                className="font-display text-[clamp(2.2rem,5.8vw,5.4rem)] font-bold leading-[1.0] tracking-tight text-[#161412]"
              >
                THE ART OF{' '}
                <span className="text-[#C41E1E]">NIGERIAN</span>{' '}
                FLAVOUR.
              </motion.h1>
            </motion.div>

            <motion.p
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.16, ease: [0.16, 1, 0.3, 1] }}
              className="text-sm sm:text-xl text-[#4E4740] max-w-xl leading-relaxed"
            >
              Bold flavours. Authentic ingredients. A culinary experience worth remembering.
            </motion.p>

            {/* Compact Dual-CTA Row on Mobile & Desktop */}
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.24, ease: [0.16, 1, 0.3, 1] }}
              className="pt-1 flex flex-wrap items-center gap-3 sm:gap-4"
            >
              <MagneticWrapper>
                <a
                  href="#menu"
                  className="inline-flex items-center gap-2 sm:gap-3 px-5 sm:px-7 py-3 sm:py-4 bg-[#C41E1E] hover:bg-[#DC2626] text-white text-xs sm:text-sm font-semibold tracking-[0.12em] sm:tracking-[0.14em] uppercase transition-colors whitespace-nowrap shrink-0 shadow-md shadow-[#C41E1E]/20"
                >
                  <span>Explore Our Menu</span>
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </a>
              </MagneticWrapper>

              <a
                href="#enquire"
                className="inline-flex items-center gap-2 px-5 sm:px-7 py-3 sm:py-4 border border-[#161412]/30 bg-white/75 hover:bg-[#161412] hover:text-white text-[#161412] text-xs sm:text-sm font-semibold tracking-[0.12em] sm:tracking-[0.14em] uppercase transition-colors whitespace-nowrap shrink-0"
              >
                <span>Make an Enquiry</span>
              </a>
            </motion.div>

            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.7, delay: 0.32 }}
              className="pt-3 sm:pt-5 border-t border-[#E5DDD0] flex flex-wrap items-center gap-x-4 sm:gap-x-5 gap-y-1.5 text-[11px] sm:text-xs text-[#686058] font-medium"
            >
              <span>Everyday Meals</span>
              <span aria-hidden="true" className="text-[#C41E1E]">
                ·
              </span>
              <span>Cakes, Pastries &amp; Parfaits</span>
              <span aria-hidden="true" className="text-[#C41E1E]">
                ·
              </span>
              <span>Small Chops, Shawarma &amp; Grills</span>
              <span aria-hidden="true" className="text-[#C41E1E]">
                ·
              </span>
              <span>Food Trays &amp; Catering</span>
            </motion.div>
          </div>

          {/* Right Layered Parallax Culinary Composition (Compact Pairing on Mobile) */}
          <div className="lg:col-span-6 relative">
            {/* Mobile & Tablet 2-Frame Asymmetric Strip */}
            <div className="grid grid-cols-12 gap-2.5 lg:hidden">
              <div className="col-span-8 aspect-[4/3] overflow-hidden border border-[#E5DDD0] shadow-md bg-[#EFE6D8]">
                <img
                  src={STUDIO_IMAGES.heroSoup}
                  alt="Authentic Nigerian Fisherman and Ofe Nsala soup with fresh catfish, jumbo prawn, periwinkle, crab, and pounded yam"
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="col-span-4 flex flex-col gap-2.5">
                <div className="flex-1 overflow-hidden border border-[#E5DDD0] shadow-sm bg-white p-1">
                  <img
                    src={STUDIO_IMAGES.jollofNative}
                    alt="Smoky Nigerian party jollof rice and native rice"
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="bg-white border border-[#E5DDD0] px-2.5 py-2 text-[10px] leading-tight">
                  <p className="font-bold text-[#C41E1E] uppercase tracking-wider">Featured</p>
                  <p className="font-semibold text-[#161412] mt-0.5">Ofe Nsala &amp; Jollof</p>
                </div>
              </div>
            </div>

            {/* Desktop Layered Parallax Showcase */}
            <div className="hidden lg:block relative pt-4 pb-16 pl-4">
              <motion.div
                style={{ y: mainPhotoY }}
                initial={{ clipPath: 'inset(10% 0% 10% 0%)', opacity: 0.3 }}
                animate={{ clipPath: 'inset(0% 0% 0% 0%)', opacity: 1 }}
                transition={{ duration: 0.85, ease: [0.16, 1, 0.3, 1] }}
                className="relative aspect-[16/11] overflow-hidden shadow-2xl shadow-black/15 border border-[#E5DDD0] bg-[#EFE6D8]"
              >
                <img
                  src={STUDIO_IMAGES.heroSoup}
                  alt="Authentic Nigerian Fisherman and Ofe Nsala soup with fresh catfish, jumbo prawn, periwinkle, crab, and pounded yam"
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover scale-[1.03]"
                />
              </motion.div>

              <motion.div
                style={{ y: floatPhotoY }}
                initial={{ opacity: 0, y: 28 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.75, delay: 0.25, ease: [0.16, 1, 0.3, 1] }}
                className="absolute -bottom-2 -left-12 w-56 bg-white p-2.5 shadow-xl shadow-black/10 border border-[#E5DDD0]"
              >
                <div className="aspect-[4/3] overflow-hidden">
                  <img
                    src={STUDIO_IMAGES.jollofNative}
                    alt="Smoky Nigerian party jollof rice and native rice with grilled croaker and plantain"
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="pt-2 px-1 flex items-center justify-between text-[11px]">
                  <span className="font-semibold text-[#161412]">Jollof &amp; Native Rice</span>
                  <span className="text-[#C41E1E] font-semibold">01</span>
                </div>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.7, delay: 0.3, ease: [0.16, 1, 0.3, 1] }}
                className="flex absolute -top-2 right-4 bg-white/95 backdrop-blur-sm border border-[#E5DDD0] px-4 py-2.5 shadow-md items-center gap-3"
              >
                <span className="w-2 h-2 bg-[#C41E1E]" aria-hidden="true" />
                <span className="text-xs font-medium text-[#161412]">
                  Ofe Nsala &amp; Coastal Fisherman
                </span>
              </motion.div>
            </div>
          </div>
        </div>

        {/* Scroll Prompt */}
        <div className="hidden sm:flex mt-6 justify-center lg:justify-start">
          <a
            href="#brand-story"
            className="inline-flex items-center gap-2 text-xs uppercase tracking-[0.2em] text-[#686058] hover:text-[#C41E1E] transition-colors"
          >
            <span>Scroll to Explore</span>
            <motion.span
              animate={prefersReduced ? undefined : { y: [0, 4, 0] }}
              transition={{ duration: 1.8, repeat: Infinity, ease: 'easeInOut' }}
            >
              <ArrowDown className="w-3.5 h-3.5 text-[#C41E1E]" aria-hidden="true" />
            </motion.span>
          </a>
        </div>
      </div>

      {/* Smooth Flowing Curved Divider Into White Brand Story */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute bottom-0 inset-x-0 overflow-hidden leading-none"
      >
        <svg
          viewBox="0 0 1440 56"
          preserveAspectRatio="none"
          className="w-full h-6 sm:h-12 fill-[#FFFFFF]"
        >
          <path d="M0,56 L1440,56 L1440,16 C1060,56 380,0 0,36 Z" />
        </svg>
      </div>
    </section>
  );
}
