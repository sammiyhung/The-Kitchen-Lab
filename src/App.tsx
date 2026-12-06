import { useState } from 'react';
import { BrandAndSignatures } from './components/BrandAndSignatures';
import { CatalogueAdminModal } from './components/CatalogueAdminModal';
import { CategorySpotlights } from './components/CategorySpotlights';
import { EnquiryAndContact } from './components/EnquiryAndContact';
import { ExperienceAndCombos } from './components/ExperienceAndCombos';
import { ExploreMenuSection } from './components/ExploreMenuSection';
import { Footer } from './components/Footer';
import { HeroSection } from './components/HeroSection';
import { LightboxModal, LightboxState } from './components/LightboxModal';
import { Navbar } from './components/Navbar';
import { OrderBagDrawer } from './components/OrderBagDrawer';
import { WhyAndGallery } from './components/WhyAndGallery';
import { KitchenProvider } from './context/KitchenContext';
import { ShoppingPathId } from './types/kitchen';

function KitchenLabMicrosite() {
  const [lightbox, setLightbox] = useState<LightboxState | null>(null);
  const [preselectedMeal, setPreselectedMeal] = useState('');
  const [externalCat, setExternalCat] = useState<{
    categoryId: string;
    pathId?: ShoppingPathId;
  } | null>(null);

  const handleOpenLightbox = (
    src: string,
    title: string,
    caption: string,
    galleryIndex?: number
  ) => {
    setLightbox({ src, title, caption, galleryIndex });
  };

  const handleSelectComboEnquiry = (comboTitle: string) => {
    setPreselectedMeal(comboTitle);
    const el = document.getElementById('enquire');
    el?.scrollIntoView({ behavior: 'smooth' });
  };

  const handleJumpToCategory = (categoryId: string, pathId?: ShoppingPathId) => {
    setExternalCat({ categoryId, pathId });
    const el = document.getElementById('menu');
    el?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <div className="min-h-screen bg-[#FAF6EF] text-[#161412] flex flex-col">
      <Navbar />

      <main className="flex-1">
        <HeroSection />
        <BrandAndSignatures onOpenLightbox={handleOpenLightbox} />
        <CategorySpotlights
          onOpenLightbox={handleOpenLightbox}
          onJumpToCategory={handleJumpToCategory}
          onPreselectEnquiry={handleSelectComboEnquiry}
        />
        <ExploreMenuSection
          onOpenLightbox={handleOpenLightbox}
          externalCategorySelection={externalCat}
        />
        <ExperienceAndCombos
          onOpenLightbox={handleOpenLightbox}
          onSelectComboEnquiry={handleSelectComboEnquiry}
        />
        <WhyAndGallery onOpenLightbox={handleOpenLightbox} />
        <EnquiryAndContact preselectedMeal={preselectedMeal} />
      </main>

      <Footer />

      <LightboxModal
        active={lightbox}
        onClose={() => setLightbox(null)}
        onChange={setLightbox}
      />
      <OrderBagDrawer />
      <CatalogueAdminModal />
    </div>
  );
}

export default function App() {
  return (
    <KitchenProvider>
      <KitchenLabMicrosite />
    </KitchenProvider>
  );
}
