import { useState } from 'react';
import { type MenuCategoryId } from './data/aanganData';
import { Navbar } from './components/Navbar';
import { HeroSection } from './components/HeroSection';
import { CourtyardTransition } from './components/CourtyardTransition';
import { StorySection } from './components/StorySection';
import { MenuSection } from './components/MenuSection';
import { MenuModal } from './components/MenuModal';
import { PopularDishesSection } from './components/PopularDishesSection';
import { ServicesEventsSection } from './components/ServicesEventsSection';
import { ReviewsSection } from './components/ReviewsSection';
import { ReservationSection } from './components/ReservationSection';
import { Footer } from './components/Footer';

export default function App() {
  const [activeMenuId, setActiveMenuId] = useState<MenuCategoryId | null>(null);

  return (
    <div className="min-h-screen bg-[#161616] text-[#f5f4ef]">
      <Navbar />
      <main>
        <HeroSection />
        <CourtyardTransition />
        <StorySection />
        <MenuSection onOpenMenu={(id) => setActiveMenuId(id)} />
        <PopularDishesSection />
        <ServicesEventsSection />
        <ReviewsSection />
        <ReservationSection />
      </main>
      <Footer />

      <MenuModal
        activeCategoryId={activeMenuId}
        onSelectCategory={(id) => setActiveMenuId(id)}
        onClose={() => setActiveMenuId(null)}
      />
    </div>
  );
}
