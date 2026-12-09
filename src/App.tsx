import { useEffect, useRef } from 'react';
import { Toaster } from 'sonner';
import { MotionConfig } from 'motion/react';
import { useTranslation } from 'react-i18next';
import { ThemeProvider } from '@/components/ThemeProvider';
import { SectionDivider } from '@/components/SectionTransition';
import { Header } from '@/sections/Header';
import { Hero } from '@/sections/Hero';
import { Products } from '@/sections/Products';
import { HowToBuy } from '@/sections/HowToBuy';
import { PackBuilder } from '@/sections/PackBuilder';
import { Storyboard } from '@/sections/Storyboard';
import { About } from '@/sections/About';
import { NutritionRecipes } from '@/sections/NutritionRecipes';
import { Testimonials } from '@/sections/Testimonials';
import { Newsletter } from '@/sections/Newsletter';
import { Contact } from '@/sections/Contact';
import { Footer } from '@/sections/Footer';
import { CartDrawer } from '@/components/CartDrawer';
import { LoginModal } from '@/components/LoginModal';
import { Chatbot } from '@/components/Chatbot';
import { useAppStore } from '@/store';

/**
 * Lazy-loads and plays/pauses the Nordic ambient track ONLY when the user
 * actively enables sound in the header (zero initial network overhead).
 */
function AmbientSoundController() {
  const soundEnabled = useAppStore((state) => state.soundEnabled);
  const toggleSound = useAppStore((state) => state.toggleSound);
  const audioRef = useRef<HTMLAudioElement | null>(null);

  useEffect(() => {
    if (soundEnabled) {
      if (!audioRef.current) {
        const audio = new Audio('/nordic-ambient.mp3');
        audio.loop = true;
        audio.volume = 0.2;
        audio.preload = 'none';
        audioRef.current = audio;
      }
      audioRef.current.play().catch(() => {
        // Browser blocked autoplay without prior gesture; keep state synced cleanly
        toggleSound();
      });
    } else if (audioRef.current) {
      audioRef.current.pause();
    }
  }, [soundEnabled, toggleSound]);

  useEffect(() => {
    return () => {
      if (audioRef.current) {
        audioRef.current.pause();
        audioRef.current = null;
      }
    };
  }, []);

  return null;
}

function App() {
  const { i18n } = useTranslation();
  const isEn = i18n.language?.startsWith('en');

  return (
    <MotionConfig reducedMotion="user">
      <ThemeProvider>
        <AmbientSoundController />
        <div className="min-h-screen bg-[#FAF8F5] text-[#192434] overflow-x-clip">
          {/* Accessible Skip-to-Content Link */}
          <a
            href="#main-content"
            className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-[100] focus:px-4 focus:py-2 focus:rounded-xl focus:bg-[#004B87] focus:text-white focus:font-bold focus:shadow-lg"
          >
            {isEn ? 'Skip to main content' : 'Saltar al contenido principal'}
          </a>

          {/* Header */}
          <Header />

          {/* Main Content — Ordered: 1. Hero -> 2. Products -> 3. HowToBuy -> 4. Storyboard -> 5. About -> 6. Testimonials -> 7. Newsletter -> 8. Contact */}
          <main id="main-content" className="overflow-x-clip">
            {/* 1. Inicio / Hero Principal */}
            <Hero />

            <SectionDivider variant="cream-to-cream" />

            {/* 2. Productos / Catálogo */}
            <Products />

            <SectionDivider variant="cream-to-sand" />

            {/* 3. Cómo comprar */}
            <HowToBuy />

            <SectionDivider variant="sand-to-cream" />

            {/* 4. Armador de Pack Semanal Velmor */}
            <PackBuilder />

            <SectionDivider variant="cream-to-cream" />

            {/* 5. Galería Horizontal Artesanal · Dosquebradas */}
            <Storyboard />

            <SectionDivider variant="cream-to-sand" />

            {/* 6. Nosotros & "Ver nuestra historia" */}
            <About />

            <SectionDivider variant="sand-to-cream" />

            {/* 7. Comparativa Nutricional & Recetas con Skyr */}
            <NutritionRecipes />

            <SectionDivider variant="cream-to-cream" />

            {/* 8. Testimonios & Preguntas Frecuentes */}
            <Testimonials />

            <SectionDivider variant="cream-to-cream" />

            {/* 7. Calculadora de Porciones & Newsletter */}
            <Newsletter />

            <SectionDivider variant="cream-to-white" />

            {/* 8. Contáctanos */}
            <Contact />

            <SectionDivider variant="white-to-sky" />
          </main>

          {/* Footer con "Síguenos en nuestras redes" */}
          <Footer />

          {/* Modals & Drawers */}
          <CartDrawer />
          <LoginModal />

          {/* Floating Elements */}
          <Chatbot />

          {/* Toast Notifications - Fast 1.2s Duration */}
          <Toaster
            position="top-right"
            duration={1200}
            visibleToasts={1}
            richColors
            closeButton
            toastOptions={{
              duration: 1200,
              style: {
                fontFamily: "'Plus Jakarta Sans', sans-serif",
              },
            }}
          />
        </div>
      </ThemeProvider>
    </MotionConfig>
  );
}

export default App;
