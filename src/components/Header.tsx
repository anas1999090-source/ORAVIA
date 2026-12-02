import { useState } from 'react';
import { Menu, ShoppingBag, X } from 'lucide-react';
import { STORE_CONFIG } from '../config/store';
import { useCart } from '../context/CartContext';
import { BrandMark } from './BrandMark';

interface HeaderProps {
  currentView: 'home' | 'checkout';
  onNavigateSection: (sectionId: string) => void;
  onOrderNow: () => void;
}

const NAV_LINKS = [
  { id: 'pack-overview', label: 'مزايا الباك' },
  { id: 'products', label: 'مكونات الباك' },
  { id: 'reviews', label: 'آراء العملاء' },
  { id: 'faq', label: 'الأسئلة الشائعة' },
];

export function Header({ currentView, onNavigateSection, onOrderNow }: HeaderProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const { totalQuantity, openDrawer } = useCart();

  return (
    <header className="relative md:sticky md:top-0 z-40 bg-white/95 backdrop-blur-md border-b border-[#1F2421]/6">
      <div className="max-w-[1240px] mx-auto px-4 sm:px-6 lg:px-10 h-16 md:h-[72px] flex items-center justify-between gap-8">
        {/* Zone 1: Brand Wordmark */}
        <a
          href="#/"
          onClick={(e) => {
            e.preventDefault();
            onNavigateSection('top');
          }}
          aria-label="ORAVIA الصفحة الرئيسية"
          className="focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#5B9144] rounded-md shrink-0"
        >
          <BrandMark variant="dark" />
        </a>

        {/* Zone 2: Clean single-line Navigation Links + Cart Link */}
        <nav
          aria-label="التنقل الرئيسي"
          className="hidden md:flex items-center gap-6 text-sm font-medium text-[#5C665F]"
        >
          {NAV_LINKS.map((link) => (
            <button
              key={link.id}
              type="button"
              onClick={() => onNavigateSection(link.id)}
              className="whitespace-nowrap shrink-0 py-1 hover:text-[#1F2421] transition-colors duration-150 border-b border-transparent hover:border-[#5B9144] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#5B9144] rounded-sm"
            >
              {link.label}
            </button>
          ))}

          <button
            type="button"
            onClick={openDrawer}
            className="inline-flex items-center gap-1.5 whitespace-nowrap shrink-0 py-1 text-[#1F2421] hover:text-[#5B9144] transition-colors duration-150 border-b border-transparent hover:border-[#5B9144] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#5B9144] rounded-sm tabular-nums-ar"
          >
            <ShoppingBag className="w-4 h-4 text-[#5B9144]" aria-hidden="true" />
            <span>السلة ({totalQuantity})</span>
          </button>
        </nav>

        {/* Zone 3: Single Primary Action + Mobile Controls */}
        <div className="flex items-center gap-2 shrink-0">
          {currentView === 'checkout' ? (
            <button
              type="button"
              onClick={() => onNavigateSection('top')}
              className="hidden md:inline-flex items-center justify-center whitespace-nowrap shrink-0 border border-[#1F2421]/20 text-[#1F2421] hover:bg-[#EEF4EC] px-5 py-2 text-sm font-medium rounded-full transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#5B9144]"
            >
              العودة للمتجر
            </button>
          ) : (
            <button
              type="button"
              onClick={onOrderNow}
              className="hidden md:inline-flex items-center justify-center gap-2 whitespace-nowrap shrink-0 border border-[#5B9144] text-[#1F2421] hover:bg-[#5B9144] hover:text-white px-5 py-2 text-sm font-medium rounded-full transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-[#5B9144]"
            >
              <span>اطلب الآن · {STORE_CONFIG.priceMAD} {STORE_CONFIG.currencyLabel}</span>
            </button>
          )}

          {/* Mobile Cart Icon */}
          <button
            type="button"
            onClick={openDrawer}
            aria-label={`سلة المشتريات (${totalQuantity})`}
            className="md:hidden inline-flex items-center gap-1.5 px-3 h-10 rounded-full border border-[#1F2421]/12 text-xs font-semibold text-[#1F2421] hover:bg-[#EEF4EC] transition-colors tabular-nums-ar"
          >
            <ShoppingBag className="w-4 h-4 text-[#5B9144]" aria-hidden="true" />
            <span>{totalQuantity}</span>
          </button>

          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            aria-expanded={mobileMenuOpen}
            aria-label={mobileMenuOpen ? 'إغلاق القائمة' : 'فتح القائمة'}
            className="md:hidden inline-flex items-center justify-center w-10 h-10 rounded-lg text-[#1F2421] hover:bg-[#EEF4EC] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#5B9144]"
          >
            {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      {mobileMenuOpen && (
        <nav
          aria-label="قائمة الهاتف"
          className="md:hidden bg-white border-t border-[#1F2421]/8 px-4 py-4 space-y-1"
        >
          {NAV_LINKS.map((link) => (
            <button
              key={link.id}
              type="button"
              onClick={() => {
                setMobileMenuOpen(false);
                onNavigateSection(link.id);
              }}
              className="block w-full text-right py-3 px-3 text-base font-medium text-[#1F2421] hover:bg-[#EEF4EC]/60 rounded-lg transition-colors"
            >
              {link.label}
            </button>
          ))}
          <button
            type="button"
            onClick={() => {
              setMobileMenuOpen(false);
              onNavigateSection('cart');
            }}
            className="block w-full text-right py-3 px-3 text-base font-medium text-[#1F2421] hover:bg-[#EEF4EC]/60 rounded-lg transition-colors"
          >
            سلة المشتريات ({totalQuantity})
          </button>
          <div className="pt-2">
            <button
              type="button"
              onClick={() => {
                setMobileMenuOpen(false);
                onOrderNow();
              }}
              className="flex items-center justify-center w-full py-3 px-4 bg-[#5B9144] text-white font-semibold rounded-full"
            >
              اطلب الآن · {STORE_CONFIG.priceMAD} {STORE_CONFIG.currencyLabel}
            </button>
          </div>
        </nav>
      )}
    </header>
  );
}
