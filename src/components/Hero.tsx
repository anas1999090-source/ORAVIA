import { ArrowLeft, Check, Plus, Truck } from 'lucide-react';
import { motion } from 'motion/react';
import { HERO_PACK_BULLETS, STORE_CONFIG } from '../config/store';
import { useCart } from '../context/CartContext';
import { FloatingLeafAccent } from './BotanicalOrnament';
import { SafeImage } from './SafeImage';

interface HeroProps {
  onOrderNow: () => void;
}

export function Hero({ onOrderNow }: HeroProps) {
  const { addPackToCart } = useCart();

  return (
    <section className="relative overflow-hidden bg-white pt-8 pb-14 sm:pt-12 sm:pb-20 lg:pt-16 lg:pb-24 border-b border-[#1F2421]/6">
      {/* Subtle floating leaf decorations on white studio canvas */}
      <FloatingLeafAccent className="pointer-events-none hidden md:block absolute top-8 end-12 w-16 h-16 opacity-65" />
      <FloatingLeafAccent flip className="pointer-events-none hidden lg:block absolute -bottom-4 -start-4 w-32 h-32 opacity-75" />

      <div className="relative max-w-[1240px] mx-auto px-4 sm:px-6 lg:px-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          {/* Pure-White Pack Image Column — Seamlessly blends with white site background */}
          <motion.div
            initial={{ opacity: 0, scale: 0.97 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
            className="order-1 lg:order-2 lg:col-span-6 flex items-center justify-center"
          >
            <div className="relative w-full max-w-[460px] aspect-square bg-white flex items-center justify-center">
              <SafeImage
                src={STORE_CONFIG.packStudioImage}
                alt={STORE_CONFIG.packStudioAlt}
                loading="eager"
                fallbackTitle="ORAVIA 3-Piece Pack"
                className="w-full h-full object-contain"
              />
            </div>
          </motion.div>

          {/* Pack Copy Column — Opposite the Pack Image */}
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, delay: 0.06, ease: [0.16, 1, 0.3, 1] }}
            className="order-2 lg:order-1 lg:col-span-6 flex flex-col justify-center"
          >
            <p className="text-xs sm:text-sm font-medium text-[#5B9144] mb-3">
              {STORE_CONFIG.brandName} · باك متكامل من 3 منتجات طبيعية
            </p>

            <h1
              style={{ textWrap: 'balance' }}
              className="text-3xl sm:text-5xl font-bold leading-[1.2] text-[#1F2421] mb-4"
            >
              العناية الكاملة بالفم وتبييض الأسنان
            </h1>

            <p className="text-sm sm:text-base leading-[1.8] text-[#5C665F] max-w-xl mb-6">
              باك عملي متكامل يجمع بين بودرة أورافيا 50غ، جل الأعشاب مسكال، وفرشاة الخيزران الطبيعية ليمنحك روتين عناية يومي شامل في علبة واحدة.
            </p>

            {/* Core Pack Benefits opposite the Pack photo */}
            <ul className="space-y-3 mb-7">
              {HERO_PACK_BULLETS.map((bullet) => (
                <li
                  key={bullet.title}
                  className="flex items-start gap-3 bg-white border border-[#1F2421]/8 rounded-2xl px-4 py-3"
                >
                  <span className="mt-0.5 w-5 h-5 rounded-full bg-[#E2ECE0] text-[#467633] flex items-center justify-center shrink-0">
                    <Check className="w-3.5 h-3.5" aria-hidden="true" />
                  </span>
                  <div>
                    <span className="block text-sm sm:text-base font-semibold text-[#1F2421]">
                      {bullet.title}
                    </span>
                    <span className="block text-xs sm:text-sm text-[#5C665F]">
                      {bullet.detail}
                    </span>
                  </div>
                </li>
              ))}
            </ul>

            {/* Price & Free Delivery Strip */}
            <div className="flex flex-wrap items-center gap-4 mb-7 pb-6 border-b border-[#1F2421]/8">
              <div className="flex items-baseline gap-1.5">
                <span className="text-3xl sm:text-4xl font-bold text-[#1F2421] tabular-nums-ar">
                  {STORE_CONFIG.priceMAD}
                </span>
                <span className="text-base font-semibold text-[#5B9144]">
                  {STORE_CONFIG.currencyLabel}
                </span>
              </div>

              <span aria-hidden="true" className="text-[#5C665F]/40">·</span>

              <div className="flex items-center gap-2 text-xs sm:text-sm text-[#5C665F]">
                <Truck className="w-4 h-4 text-[#5B9144] shrink-0" aria-hidden="true" />
                <span className="font-medium text-[#1F2421]">{STORE_CONFIG.shippingLabel}</span>
                <span aria-hidden="true">·</span>
                <span>الدفع عند الاستلام</span>
              </div>
            </div>

            {/* Action Buttons: Order Now (Dedicated Checkout Page) + Add to Cart */}
            <div className="flex flex-wrap items-center gap-3.5">
              <button
                type="button"
                onClick={onOrderNow}
                className="group inline-flex items-center justify-center gap-2.5 whitespace-nowrap shrink-0 bg-[#5B9144] hover:bg-[#467633] text-white px-8 py-3.5 text-sm sm:text-base font-semibold rounded-full shadow-[0_12px_24px_-10px_rgba(91,145,68,0.55)] transition-all duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-[#5B9144]"
              >
                <span>اطلب الآن</span>
                <ArrowLeft
                  className="w-4 h-4 transition-transform duration-150 group-hover:-translate-x-1"
                  aria-hidden="true"
                />
              </button>

              <button
                type="button"
                onClick={() => addPackToCart({ quantity: 1, openCart: true })}
                className="inline-flex items-center justify-center gap-2 whitespace-nowrap shrink-0 px-6 py-3.5 text-sm sm:text-base font-medium text-[#1F2421] bg-white border border-[#5B9144] hover:bg-[#EEF4EC] rounded-full transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#5B9144]"
              >
                <Plus className="w-4 h-4 text-[#5B9144]" aria-hidden="true" />
                <span>أضف إلى السلة</span>
              </button>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
