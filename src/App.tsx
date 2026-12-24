/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import {MotionConfig} from 'framer-motion';
import {Navbar} from './components/Navbar';
import {HeroSection} from './components/HeroSection';
import {AboutSection} from './components/AboutSection';
import {HighlightsSection} from './components/HighlightsSection';
import {MenuSection} from './components/MenuSection';
import {GallerySection} from './components/GallerySection';
import {ExperiencesSection} from './components/ExperiencesSection';
import {ReviewsSection} from './components/ReviewsSection';
import {ReservationsSection} from './components/ReservationsSection';
import {ContactSection} from './components/ContactSection';
import {Footer} from './components/Footer';

export default function App() {
  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen bg-[#0B0A09] text-[#F5EFE6]">
        <Navbar />
        <main>
          <HeroSection />
          <AboutSection />
          <HighlightsSection />
          <MenuSection />
          <GallerySection />
          <ExperiencesSection />
          <ReviewsSection />
          <ReservationsSection />
          <ContactSection />
        </main>
        <Footer />
      </div>
    </MotionConfig>
  );
}
