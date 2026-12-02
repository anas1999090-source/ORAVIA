import { useEffect, useState } from 'react';
import { STORE_CONFIG } from '../config/store';

interface MobileStickyBarProps {
  hidden: boolean;
  onOrderNow: () => void;
}

export function MobileStickyBar({ hidden, onOrderNow }: MobileStickyBarProps) {
  const [hideNearCart, setHideNearCart] = useState(false);

  useEffect(() => {
    if (hidden) return;
    const cartEl = document.getElementById('cart');
    if (!cartEl || typeof IntersectionObserver === 'undefined') return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        setHideNearCart(entry.isIntersecting);
      },
      { threshold: 0.15 }
    );

    observer.observe(cartEl);
    return () => observer.disconnect();
  }, [hidden]);

  if (hidden || hideNearCart) return null;

  return (
    <div className="md:hidden fixed bottom-0 inset-x-0 z-40 bg-white/95 backdrop-blur-md border-t border-[#1F2421]/10 px-4 py-2.5 shadow-[0_-8px_24px_-12px_rgba(31,36,33,0.12)]">
      <div className="flex items-center justify-between gap-4">
        <div className="leading-tight">
          <span className="block text-[11px] text-[#5B9144] font-medium">
            باك 3 قطع · توصيل مجاني
          </span>
          <span className="text-lg font-bold text-[#1F2421] tabular-nums-ar">
            {STORE_CONFIG.priceMAD} {STORE_CONFIG.currencyLabel}
          </span>
        </div>

        <button
          type="button"
          onClick={onOrderNow}
          className="inline-flex items-center justify-center whitespace-nowrap shrink-0 bg-[#5B9144] hover:bg-[#467633] text-white px-6 py-2.5 text-sm font-semibold rounded-full transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#5B9144]"
        >
          اطلب الآن
        </button>
      </div>
    </div>
  );
}
