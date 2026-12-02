import { STORE_CONFIG } from '../config/store';
import { BrandMark } from './BrandMark';

interface FooterProps {
  onNavigateSection: (sectionId: string) => void;
  onOrderNow: () => void;
}

export function Footer({ onNavigateSection, onOrderNow }: FooterProps) {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-white text-[#1F2421] border-t border-[#1F2421]/8 pt-14 pb-24 md:pb-12">
      <div className="max-w-[1240px] mx-auto px-4 sm:px-6 lg:px-10">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 pb-10 border-b border-[#1F2421]/8">
          <div className="md:col-span-5">
            <BrandMark variant="dark" className="mb-4" />
            <p className="text-sm leading-[1.8] text-[#5C665F] max-w-sm">
              {STORE_CONFIG.packName} — العناية اليومية بالفم وتبييض الأسنان وإزالة رائحة الفم بسعر {STORE_CONFIG.priceMAD} {STORE_CONFIG.currencyLabel} شامل التوصيل المجاني بالمغرب.
            </p>
          </div>

          <div className="md:col-span-4">
            <h3 className="text-sm font-semibold text-[#5B9144] mb-4">روابط الصفحة</h3>
            <ul className="space-y-2.5 text-sm text-[#5C665F]">
              <li>
                <button
                  type="button"
                  onClick={() => onNavigateSection('pack-overview')}
                  className="hover:text-[#1F2421] transition-colors"
                >
                  مزايا الباك
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onNavigateSection('products')}
                  className="hover:text-[#1F2421] transition-colors"
                >
                  المنتجات الثلاثة
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onNavigateSection('reviews')}
                  className="hover:text-[#1F2421] transition-colors"
                >
                  آراء العملاء
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onNavigateSection('faq')}
                  className="hover:text-[#1F2421] transition-colors"
                >
                  الأسئلة الشائعة
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onNavigateSection('cart')}
                  className="hover:text-[#1F2421] transition-colors"
                >
                  سلة المشتريات
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={onOrderNow}
                  className="hover:text-[#1F2421] font-medium text-[#5B9144] transition-colors"
                >
                  اطلب الآن ({STORE_CONFIG.priceMAD} {STORE_CONFIG.currencyLabel} · توصيل مجاني)
                </button>
              </li>
            </ul>
          </div>

          <div className="md:col-span-3">
            <h3 className="text-sm font-semibold text-[#5B9144] mb-4">الطلب والتوصيل</h3>
            <p className="text-sm leading-[1.8] text-[#5C665F]">
              توصيل مجاني لجميع مدن المملكة المغربية مع الدفع نقداً عند الاستلام.
            </p>
          </div>
        </div>

        <div className="pt-6 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-[#5C665F]">
          <p>© {currentYear} {STORE_CONFIG.brandName}. جميع الحقوق محفوظة.</p>
          <p>منتجات عناية يومية بالفم · لا تغني عن استشارة طبيب الأسنان</p>
        </div>
      </div>
    </footer>
  );
}
