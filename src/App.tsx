import { useCallback, useEffect, useState } from 'react';
import { CheckCircle2, MessageCircle, X } from 'lucide-react';
import { CartDrawer } from './components/CartDrawer';
import { CartSection } from './components/CartSection';
import { CheckoutPage } from './components/CheckoutPage';
import { FaqSection } from './components/FaqSection';
import { Footer } from './components/Footer';
import { Header } from './components/Header';
import { Hero } from './components/Hero';
import { MobileStickyBar } from './components/MobileStickyBar';
import { PackOverviewSection } from './components/PackOverviewSection';
import { ProductsSection } from './components/ProductsSection';
import { ReviewsSection } from './components/ReviewsSection';
import { SpecialOfferSection } from './components/SpecialOfferSection';
import { STORE_CONFIG } from './config/store';
import { CartProvider, useCart } from './context/CartContext';
import { trackViewContent } from './utils/metaPixel';

type AppView = 'home' | 'checkout';

function getViewFromHash(): AppView {
  if (typeof window === 'undefined') return 'home';
  return window.location.hash === '#/checkout' ? 'checkout' : 'home';
}

function StoreShell() {
  const [view, setView] = useState<AppView>(getViewFromHash);
  const {
    ensurePackInCartForCheckout,
    lastAddedNotice,
    dismissNotice,
    openDrawer,
  } = useCart();

  const whatsappDirectUrl = `https://wa.me/${STORE_CONFIG.whatsappNumber.replace(/\D/g, '')}`;

  useEffect(() => {
    trackViewContent({
      contentName: STORE_CONFIG.packName,
      value: STORE_CONFIG.priceMAD,
    });
  }, []);

  useEffect(() => {
    const handleHashChange = () => {
      setView(getViewFromHash());
    };
    window.addEventListener('hashchange', handleHashChange);
    return () => window.removeEventListener('hashchange', handleHashChange);
  }, []);

  const goToCheckout = useCallback(
    (sourceProductName?: string) => {
      ensurePackInCartForCheckout(sourceProductName);
      setView('checkout');
      if (window.location.hash !== '#/checkout') {
        window.location.hash = '#/checkout';
      }
      window.scrollTo({ top: 0, behavior: 'smooth' });
    },
    [ensurePackInCartForCheckout]
  );

  const goToHomeSection = useCallback((sectionId: string) => {
    setView('home');
    if (window.location.hash === '#/checkout') {
      window.history.replaceState(null, '', '#/');
    }

    if (sectionId === 'top') {
      window.scrollTo({ top: 0, behavior: 'smooth' });
      return;
    }

    window.setTimeout(() => {
      const target = document.getElementById(sectionId);
      if (target) {
        target.scrollIntoView({ behavior: 'smooth' });
      }
    }, 60);
  }, []);

  return (
    <div className="min-h-screen flex flex-col bg-white text-[#1F2421]">
      <Header
        currentView={view}
        onNavigateSection={goToHomeSection}
        onOrderNow={() => goToCheckout()}
      />

      {lastAddedNotice && (
        <div
          role="status"
          aria-live="polite"
          className="fixed top-20 inset-x-4 md:inset-x-auto md:start-6 z-40 max-w-md rounded-2xl bg-white border border-[#5B9144]/40 shadow-[0_18px_40px_-16px_rgba(31,36,33,0.2)] px-4 py-3 flex items-center justify-between gap-3"
        >
          <div className="flex items-center gap-2.5 text-xs sm:text-sm font-medium text-[#1F2421]">
            <CheckCircle2 className="w-4 h-4 text-[#5B9144] shrink-0" aria-hidden="true" />
            <span>{lastAddedNotice}</span>
          </div>
          <div className="flex items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={openDrawer}
              className="text-xs font-semibold text-[#5B9144] hover:text-[#467633]"
            >
              عرض السلة
            </button>
            <button
              type="button"
              onClick={dismissNotice}
              aria-label="إغلاق الإشعار"
              className="text-[#5C665F] hover:text-[#1F2421]"
            >
              <X className="w-4 h-4" aria-hidden="true" />
            </button>
          </div>
        </div>
      )}

      <main className="flex-1">
        {view === 'checkout' ? (
          <CheckoutPage onBackToStore={() => goToHomeSection('top')} />
        ) : (
          <>
            <Hero onOrderNow={() => goToCheckout()} />
            <PackOverviewSection />
            <ProductsSection onOrderNow={(name) => goToCheckout(name)} />
            <SpecialOfferSection onOrderNow={() => goToCheckout()} />
            <ReviewsSection />
            <FaqSection onOrderNow={() => goToCheckout()} />
            <CartSection onProceedToCheckout={() => goToCheckout()} />
          </>
        )}
      </main>

      <Footer
        onNavigateSection={goToHomeSection}
        onOrderNow={() => goToCheckout()}
      />

      <MobileStickyBar
        hidden={view === 'checkout'}
        onOrderNow={() => goToCheckout()}
      />

      <CartDrawer onProceedToCheckout={() => goToCheckout()} />

      {/* Floating WhatsApp Direct Chat Button (Desktop) */}
      <a
        href={whatsappDirectUrl}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="تواصل معنا عبر واتساب"
        className="hidden md:inline-flex fixed bottom-6 right-6 z-40 w-13 h-13 items-center justify-center rounded-full bg-[#25D366] hover:bg-[#1EBE5D] text-white shadow-[0_10px_24px_-6px_rgba(37,211,102,0.55)] transition-transform duration-150 hover:scale-105 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-[#25D366]"
      >
        <MessageCircle className="w-6 h-6" aria-hidden="true" />
      </a>
    </div>
  );
}

export default function App() {
  return (
    <CartProvider>
      <StoreShell />
    </CartProvider>
  );
}
