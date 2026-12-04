import { useCallback, useEffect, useState } from 'react';
import { MessageCircle } from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import {
  buildWhatsAppUrl,
  PORTFOLIO_CATEGORIES,
  STUDIO_INFO,
  type GalleryPhoto,
} from './data/studioData';
import { Navbar } from './components/Navbar';
import { Footer } from './components/Footer';
import { Preloader } from './components/Preloader';
import { GoldCursor } from './components/GoldCursor';
import { Lightbox } from './components/Lightbox';
import { HomePage } from './pages/HomePage';
import { PortfolioPage } from './pages/PortfolioPage';
import { PortfolioCategoryPage } from './pages/PortfolioCategoryPage';
import { FilmPage } from './pages/FilmPage';
import { ServicesPage } from './pages/ServicesPage';
import { AboutPage } from './pages/AboutPage';
import { EnquiryPage, type EnquiryPrefill } from './pages/EnquiryPage';

function parseRouteFromWindow(): string {
  if (typeof window === 'undefined') return '/';
  const hash = window.location.hash;
  if (hash && hash.startsWith('#/')) {
    return hash.slice(1) || '/';
  }
  const pathname = window.location.pathname;
  if (pathname && pathname !== '/' && !pathname.endsWith('.html')) {
    return pathname;
  }
  return '/';
}

export default function App() {
  const [currentPath, setCurrentPath] = useState<string>(() => parseRouteFromWindow());
  const [preloaderDone, setPreloaderDone] = useState(false);
  const [lightboxState, setLightboxState] = useState<{
    photos: GalleryPhoto[];
    index: number | null;
  }>({ photos: [], index: null });
  const [enquiryPrefill, setEnquiryPrefill] = useState<EnquiryPrefill | undefined>(undefined);

  const navigate = useCallback((nextPath: string) => {
    const normalized = nextPath.startsWith('/') ? nextPath : `/${nextPath}`;
    setCurrentPath(normalized);
    if (typeof window !== 'undefined') {
      const targetHash = `#${normalized}`;
      if (window.location.hash !== targetHash) {
        window.history.pushState({ path: normalized }, '', targetHash);
      }
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  }, []);

  useEffect(() => {
    const onPopOrHash = () => {
      setCurrentPath(parseRouteFromWindow());
      window.scrollTo({ top: 0, behavior: 'auto' });
    };
    window.addEventListener('hashchange', onPopOrHash);
    window.addEventListener('popstate', onPopOrHash);
    return () => {
      window.removeEventListener('hashchange', onPopOrHash);
      window.removeEventListener('popstate', onPopOrHash);
    };
  }, []);

  // Keep document title synchronized per route for SEO & browser tabs
  useEffect(() => {
    const matchedCategory = PORTFOLIO_CATEGORIES.find(
      (cat) => `/portfolio/${cat.slug}` === currentPath
    );

    if (matchedCategory) {
      document.title = `${matchedCategory.title} Photography — ${STUDIO_INFO.brandName} Madurai`;
    } else if (currentPath === '/portfolio') {
      document.title = `Portfolio — ${STUDIO_INFO.brandName} Luxury Photography`;
    } else if (currentPath === '/film') {
      document.title = `Cinema & Films — ${STUDIO_INFO.brandName} Madurai`;
    } else if (currentPath === '/services') {
      document.title = `Services & Luxury Packages — ${STUDIO_INFO.brandName}`;
    } else if (currentPath === '/about') {
      document.title = `About Us — ${STUDIO_INFO.brandName} | Madurai, Tamil Nadu`;
    } else if (currentPath === '/enquiry') {
      document.title = `Enquiry & Bookings — ${STUDIO_INFO.brandName} (${STUDIO_INFO.phoneRaw})`;
    } else {
      document.title = `${STUDIO_INFO.brandName} — Luxury Wedding Photography & Cinema | Madurai, Tamil Nadu`;
    }
  }, [currentPath]);

  const openLightbox = useCallback((photos: GalleryPhoto[], index: number) => {
    setLightboxState({ photos, index });
  }, []);

  const closeLightbox = useCallback(() => {
    setLightboxState((prev) => ({ ...prev, index: null }));
  }, []);

  const handleEnquireWithContext = useCallback(
    (eventType?: string, packageTier?: string, packagePrice?: string) => {
      setEnquiryPrefill({ eventType, packageTier, packagePrice });
      navigate('/enquiry');
    },
    [navigate]
  );

  const renderPage = () => {
    if (currentPath === '/' || currentPath === '') {
      return (
        <HomePage
          onNavigate={navigate}
          onOpenLightbox={openLightbox}
          onEnquireWithContext={handleEnquireWithContext}
        />
      );
    }

    if (currentPath === '/portfolio') {
      return <PortfolioPage onNavigate={navigate} onOpenLightbox={openLightbox} />;
    }

    const matchedCategory = PORTFOLIO_CATEGORIES.find(
      (cat) => `/portfolio/${cat.slug}` === currentPath
    );
    if (matchedCategory) {
      return (
        <PortfolioCategoryPage
          category={matchedCategory}
          onNavigate={navigate}
          onOpenLightbox={openLightbox}
          onEnquireWithContext={handleEnquireWithContext}
        />
      );
    }

    if (currentPath === '/film') {
      return <FilmPage onEnquireWithContext={handleEnquireWithContext} />;
    }

    if (currentPath === '/services') {
      return (
        <ServicesPage
          onNavigate={navigate}
          onEnquireWithContext={handleEnquireWithContext}
        />
      );
    }

    if (currentPath === '/about') {
      return <AboutPage onNavigate={navigate} />;
    }

    if (currentPath === '/enquiry') {
      return <EnquiryPage prefill={enquiryPrefill} />;
    }

    return (
      <HomePage
        onNavigate={navigate}
        onOpenLightbox={openLightbox}
        onEnquireWithContext={handleEnquireWithContext}
      />
    );
  };

  const quickWhatsappHref = buildWhatsAppUrl(
    "Hello IMAGE HUNTER'S, I am visiting your website and would like to enquire about photography & cinema packages."
  );

  return (
    <div className="min-h-screen bg-[#050505] text-[#F5F4F0]">
      {!preloaderDone && <Preloader onComplete={() => setPreloaderDone(true)} />}
      <GoldCursor />

      <Navbar currentPath={currentPath} onNavigate={navigate} />

      <main id="main-content" className="min-h-screen">
        <AnimatePresence mode="wait">
          <motion.div
            key={currentPath}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.28, ease: [0.16, 1, 0.3, 1] }}
          >
            {renderPage()}
          </motion.div>
        </AnimatePresence>
      </main>

      <Footer onNavigate={navigate} />

      {/* Full-Screen Editorial Lightbox */}
      <Lightbox
        photos={lightboxState.photos}
        activeIndex={lightboxState.index}
        onClose={closeLightbox}
        onChangeIndex={(nextIdx) =>
          setLightboxState((prev) => ({ ...prev, index: nextIdx }))
        }
        onEnquire={(categoryLabel) => handleEnquireWithContext(categoryLabel)}
      />

      {/* Discreet Desktop Concierge WhatsApp Button (hidden on mobile to honor mobile sticky height cap) */}
      <a
        href={quickWhatsappHref}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Chat with IMAGE HUNTER'S on WhatsApp"
        className="fixed bottom-6 right-6 z-40 hidden items-center gap-2.5 border border-[#C9A96E]/55 bg-[#0A0A0A]/90 px-4 py-3 text-xs font-medium tracking-[0.12em] text-[#C9A96E] shadow-2xl backdrop-blur-md transition-all duration-200 hover:border-[#C9A96E] hover:bg-[#C9A96E] hover:text-[#050505] md:inline-flex"
      >
        <MessageCircle className="h-4 w-4" />
        <span>WhatsApp</span>
      </a>
    </div>
  );
}
