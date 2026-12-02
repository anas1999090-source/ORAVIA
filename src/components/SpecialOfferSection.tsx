import { ArrowLeft } from 'lucide-react';
import { STORE_CONFIG } from '../config/store';
import { FloatingLeafAccent } from './BotanicalOrnament';
import { SafeImage } from './SafeImage';

interface SpecialOfferSectionProps {
  onOrderNow: () => void;
}

export function SpecialOfferSection({ onOrderNow }: SpecialOfferSectionProps) {
  return (
    <section className="relative overflow-hidden py-14 sm:py-20 bg-white border-y border-[#1F2421]/6">
      <FloatingLeafAccent className="pointer-events-none hidden md:block absolute bottom-4 end-8 w-20 h-20 opacity-65" />

      <div className="relative max-w-[1140px] mx-auto px-4 sm:px-6 lg:px-10">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 lg:gap-12 items-center">
          {/* Pure-White Seamless Pack Visual */}
          <div className="md:col-span-6 flex justify-center">
            <div className="w-[260px] sm:w-[320px] aspect-square bg-white flex items-center justify-center">
              <SafeImage
                src={STORE_CONFIG.packStudioImage}
                alt={STORE_CONFIG.packStudioAlt}
                fallbackTitle="ORAVIA Offer"
                className="w-full h-full object-contain"
              />
            </div>
          </div>

          {/* Special Offer Text */}
          <div className="md:col-span-6 text-center md:text-right">
            <p className="text-sm sm:text-base font-bold text-[#5B9144] mb-2">
              عرض خاص لفترة محدودة
            </p>
            <h2
              style={{ textWrap: 'balance' }}
              className="text-2xl sm:text-4xl font-bold text-[#1F2421] leading-snug mb-3"
            >
              احصل على الباك الكامل بـ{' '}
              <span className="text-[#5B9144] tabular-nums-ar">
                {STORE_CONFIG.priceMAD} {STORE_CONFIG.currencyLabel}
              </span>{' '}
              فقط
            </h2>
            <p className="text-sm sm:text-base text-[#5C665F] leading-relaxed mb-7 max-w-md mx-auto md:mx-0">
              بودرة أورافيا 50 غ + جل الأعشاب مسكال + فرشاة أسنان الخيزران مع توصيل مجاني إلى باب منزلك في جميع مدن المغرب.
            </p>

            <button
              type="button"
              onClick={onOrderNow}
              className="group inline-flex items-center justify-center gap-2 whitespace-nowrap px-8 py-3.5 text-sm sm:text-base font-semibold text-white bg-[#5B9144] hover:bg-[#467633] rounded-full shadow-[0_12px_24px_-10px_rgba(91,145,68,0.5)] transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#5B9144]"
            >
              <span>اطلب الآن</span>
              <ArrowLeft
                className="w-4 h-4 transition-transform duration-150 group-hover:-translate-x-1"
                aria-hidden="true"
              />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
